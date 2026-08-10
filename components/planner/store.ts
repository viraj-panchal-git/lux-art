import { create } from "zustand";
import { snapPlacementToWall } from "./wallOpenings";

export interface FurnitureItem {
  id: number;
  type: string;
  position: [number, number, number];
  rotation: [number, number, number];
  cost: number;
  seats: number;
}

/** Floor-plan wall on XZ plane: start/end are [x, z] */
export interface WallSegment {
  id: number;
  start: [number, number];
  end: [number, number];
}

export type PlannerTool = "select" | "wall" | "place";

const SNAP = 0.5;

export function snapToGrid(value: number, step = SNAP) {
  return Math.round(value / step) * step;
}

export function snapPoint(x: number, z: number): [number, number] {
  return [snapToGrid(x), snapToGrid(z)];
}

function wall(
  start: [number, number],
  end: [number, number],
  id: number
): WallSegment {
  return { id, start, end };
}

/** Preset home layouts — outer shell + room dividers */
export const ROOM_PLANS: Record<string, Omit<WallSegment, "id">[]> = {
  Open: [
    { start: [-6, -5], end: [6, -5] },
    { start: [6, -5], end: [6, 5] },
    { start: [6, 5], end: [-6, 5] },
    { start: [-6, 5], end: [-6, -5] },
  ],
  "1 BHK": [
    // Outer
    { start: [-6, -5], end: [6, -5] },
    { start: [6, -5], end: [6, 5] },
    { start: [6, 5], end: [-6, 5] },
    { start: [-6, 5], end: [-6, -5] },
    // Bedroom | Living
    { start: [0, -5], end: [0, 1] },
    // Kitchen alcove
    { start: [0, 1], end: [6, 1] },
    // Bath
    { start: [-6, 1], end: [-2.5, 1] },
    { start: [-2.5, 1], end: [-2.5, 5] },
  ],
  "2 BHK": [
    { start: [-7, -5.5], end: [7, -5.5] },
    { start: [7, -5.5], end: [7, 5.5] },
    { start: [7, 5.5], end: [-7, 5.5] },
    { start: [-7, 5.5], end: [-7, -5.5] },
    // Living / bedrooms corridor
    { start: [-1, -5.5], end: [-1, 5.5] },
    // Bedroom 1 / Bedroom 2
    { start: [-7, 0], end: [-1, 0] },
    // Kitchen
    { start: [-1, 1.5], end: [7, 1.5] },
    // Bath
    { start: [3.5, 1.5], end: [3.5, 5.5] },
  ],
};

export const FURNITURE_CATALOG: Record<string, { cost: number; seats: number }> = {
  Sofa: { cost: 1200, seats: 3 },
  Sectional: { cost: 2200, seats: 5 },
  Loveseat: { cost: 900, seats: 2 },
  Chaise: { cost: 900, seats: 2 },
  "Coffee Table": { cost: 450, seats: 0 },
  "Side Table": { cost: 220, seats: 0 },
  "Console Table": { cost: 550, seats: 0 },
  Sideboard: { cost: 850, seats: 0 },
  "Accent Chair": { cost: 350, seats: 1 },
  Ottoman: { cost: 280, seats: 1 },
  Bench: { cost: 400, seats: 2 },
  "TV Stand": { cost: 800, seats: 0 },
  Bookshelf: { cost: 600, seats: 0 },
  "Floor Lamp": { cost: 220, seats: 0 },
  "Pendant Light": { cost: 280, seats: 0 },
  Rug: { cost: 300, seats: 0 },
  Plant: { cost: 80, seats: 0 },
  "Wall Art": { cost: 350, seats: 0 },
  Fireplace: { cost: 2400, seats: 0 },
  Mirror: { cost: 400, seats: 0 },
  "AC Unit": { cost: 900, seats: 0 },
  Partition: { cost: 650, seats: 0 },
  Door: { cost: 500, seats: 0 },
  Window: { cost: 450, seats: 0 },
  "Dining Table": { cost: 900, seats: 0 },
  "Round Table": { cost: 750, seats: 0 },
  "Dining Chair": { cost: 180, seats: 1 },
  "Bar Stool": { cost: 160, seats: 1 },
  "Kitchen Island": { cost: 1400, seats: 0 },
  "Kitchen Cabinet": { cost: 1100, seats: 0 },
  Fridge: { cost: 1300, seats: 0 },
  Sink: { cost: 600, seats: 0 },
  "Office Desk": { cost: 700, seats: 0 },
  "Office Chair": { cost: 320, seats: 1 },
  "Reception Desk": { cost: 1600, seats: 0 },
  "Double Bed": { cost: 1500, seats: 0 },
  "King Bed": { cost: 2100, seats: 0 },
  "Single Bed": { cost: 800, seats: 0 },
  Nightstand: { cost: 250, seats: 0 },
  Dresser: { cost: 900, seats: 0 },
  Wardrobe: { cost: 1100, seats: 0 },
  Vanity: { cost: 700, seats: 1 },
  Bathtub: { cost: 1800, seats: 0 },
  Toilet: { cost: 450, seats: 0 },
  Shower: { cost: 900, seats: 0 },
  "Kids Bed": { cost: 650, seats: 0 },
  Crib: { cost: 550, seats: 0 },
  "Play Table": { cost: 280, seats: 0 },
  "Toy Box": { cost: 180, seats: 0 },
  "Bean Bag": { cost: 150, seats: 1 },
};

const NO_ROTATION: [number, number, number] = [0, 0, 0];

type TemplateItem = Omit<FurnitureItem, 'id'>;

function item(
  type: string,
  position: [number, number, number],
  rotation: [number, number, number] = NO_ROTATION
): TemplateItem {
  const data = FURNITURE_CATALOG[type] || { cost: 100, seats: 0 };
  return { type, position, rotation, cost: data.cost, seats: data.seats };
}

export const TEMPLATES: Record<string, TemplateItem[]> = {
  "Living Room": [
    item("Sectional", [-0.4, 0, 1.8]),
    item("Coffee Table", [0, 0, 0.3]),
    item("TV Stand", [0, 0, -3]),
    item("Rug", [0, 0, 0.4]),
    item("Floor Lamp", [2.6, 0, 2]),
    item("Fireplace", [-3.5, 0, -1]),
    item("Wall Art", [0, 0, -3.4]),
    item("Plant", [3, 0, -2]),
    item("Ottoman", [1.5, 0, 1.1]),
  ],
  Bedroom: [
    item("King Bed", [0, 0, 0]),
    item("Nightstand", [-1.7, 0, -0.2]),
    item("Nightstand", [1.7, 0, -0.2]),
    item("Dresser", [0, 0, -3.4]),
    item("Wardrobe", [-3.2, 0, 0]),
    item("Mirror", [3.2, 0, -1]),
    item("Plant", [3, 0, 2.5]),
  ],
  "Home Office": [
    item("Office Desk", [0, 0, -2]),
    item("Office Chair", [0, 0, -1]),
    item("Bookshelf", [-3, 0, -2]),
    item("Side Table", [2.2, 0, -1.5]),
    item("Plant", [3, 0, -2]),
    item("AC Unit", [0, 0, -3.5]),
  ],
  Dining: [
    item("Round Table", [0, 0, 0]),
    item("Dining Chair", [0, 0, 1.0]),
    item("Dining Chair", [0, 0, -1.0], [0, Math.PI, 0]),
    item("Dining Chair", [1.0, 0, 0], [0, Math.PI / 2, 0]),
    item("Dining Chair", [-1.0, 0, 0], [0, -Math.PI / 2, 0]),
    item("Sideboard", [0, 0, -3.2]),
    item("Pendant Light", [0, 0, 0]),
    item("Plant", [3, 0, -3]),
  ],
  Lounge: [
    item("Chaise", [-1.2, 0, 1]),
    item("Loveseat", [1.4, 0, 1.2]),
    item("Side Table", [0.2, 0, 1.3]),
    item("Rug", [0, 0, 0.8]),
    item("Floor Lamp", [2.4, 0, 2]),
    item("Wall Art", [0, 0, -3]),
    item("Partition", [-3, 0, 0]),
  ],
  Kitchen: [
    item("Kitchen Cabinet", [-2.2, 0, -2.5]),
    item("Fridge", [-3.8, 0, -2.5]),
    item("Sink", [-0.5, 0, -2.5]),
    item("Kitchen Island", [0.5, 0, 0]),
    item("Bar Stool", [-0.3, 0, 0.9]),
    item("Bar Stool", [0.5, 0, 0.9]),
    item("Bar Stool", [1.3, 0, 0.9]),
    item("Pendant Light", [0.5, 0, 0]),
  ],
  "Kids Play": [
    item("Kids Bed", [-2, 0, -1.5]),
    item("Crib", [2, 0, -1.8]),
    item("Play Table", [0.5, 0, 0.5]),
    item("Toy Box", [2.2, 0, 0.5]),
    item("Bean Bag", [-0.5, 0, 2]),
    item("Rug", [0.5, 0, 0.6]),
    item("Bookshelf", [-3.2, 0, -2]),
    item("Plant", [3, 0, 2.5]),
  ],
};

interface PlannerState {
  items: FurnitureItem[];
  walls: WallSegment[];
  selectedId: number | null;
  selectedWallId: number | null;
  tool: PlannerTool;
  pendingType: string | null;
  wallDraft: [number, number] | null;
  viewMode: "3D" | "2D";
  brandColor: string;
  isFireSafetyOn: boolean;
  isExporting: boolean;
  transformMode: "translate" | "rotate";
  activeCategory: string;

  /** Pick a library item — next floor click places it */
  selectForPlacement: (type: string) => void;
  placePendingAt: (x: number, z: number) => void;
  cancelPlacement: () => void;
  addItem: (type: string, position?: [number, number, number]) => void;
  updateItemPosition: (id: number, position: [number, number, number]) => void;
  updateItemRotation: (id: number, rotation: [number, number, number]) => void;
  setSelected: (id: number | null) => void;
  setSelectedWall: (id: number | null) => void;
  setTool: (tool: PlannerTool) => void;
  placeWallPoint: (x: number, z: number) => void;
  cancelWallDraft: () => void;
  clearWalls: () => void;
  loadRoomPlan: (planName: string) => void;
  setTransformMode: (mode: "translate" | "rotate") => void;
  setActiveCategory: (category: string) => void;
  removeSelected: () => void;
  clearAll: () => void;
  duplicateSelected: () => void;
  nudgeSelected: (dx: number, dz: number) => void;
  rotateSelected: (deltaY: number) => void;
  toggleView: () => void;
  setBrandColor: (color: string) => void;
  toggleFireSafety: () => void;
  loadTemplate: (templateName: string) => void;
  startExport: () => void;
  finishExport: () => void;
}

export const usePlannerStore = create<PlannerState>((set) => ({
  items: [],
  walls: ROOM_PLANS.Open.map((entry, index) =>
    wall(entry.start, entry.end, index + 1)
  ),
  selectedId: null,
  selectedWallId: null,
  tool: "select",
  pendingType: null,
  wallDraft: null,
  viewMode: "3D",
  brandColor: "#A68B5B",
  isFireSafetyOn: false,
  isExporting: false,
  transformMode: "translate",
  activeCategory: "Living",

  selectForPlacement: (type) =>
    set({
      pendingType: type,
      tool: "place",
      selectedId: null,
      selectedWallId: null,
      wallDraft: null,
    }),

  placePendingAt: (x, z) =>
    set((state) => {
      if (!state.pendingType) return state;
      const type = state.pendingType;
      const id = Date.now() + Math.random();
      const data = FURNITURE_CATALOG[type] || { cost: 100, seats: 0 };
      const isOpening = type === "Door" || type === "Window";
      const snapped = isOpening
        ? snapPlacementToWall(type, x, z, state.walls)
        : {
            position: [snapToGrid(x), 0, snapToGrid(z)] as [
              number,
              number,
              number,
            ],
            rotation: [0, 0, 0] as [number, number, number],
          };
      return {
        items: [
          ...state.items,
          {
            id,
            type,
            position: snapped.position,
            rotation: snapped.rotation,
            cost: data.cost,
            seats: data.seats,
          },
        ],
        selectedId: id,
        pendingType: null,
        tool: "select",
        transformMode: "translate",
      };
    }),

  cancelPlacement: () =>
    set({ pendingType: null, tool: "select" }),

  addItem: (type, position) =>
    set((state) => {
      const id = Date.now() + Math.random();
      const data = FURNITURE_CATALOG[type] || { cost: 100, seats: 0 };
      const pos = position ?? ([0, 0, 0] as [number, number, number]);
      const snapped = snapPlacementToWall(type, pos[0], pos[2], state.walls);
      return {
        items: [
          ...state.items,
          {
            id,
            type,
            position: snapped.position,
            rotation: snapped.rotation,
            cost: data.cost,
            seats: data.seats,
          },
        ],
        selectedId: id,
        pendingType: null,
        tool: "select",
        transformMode: "translate",
      };
    }),

  updateItemPosition: (id, position) =>
    set((state) => ({
      items: state.items.map((entry) => {
        if (entry.id !== id) return entry;
        if (entry.type === "Door" || entry.type === "Window") {
          const snapped = snapPlacementToWall(
            entry.type,
            position[0],
            position[2],
            state.walls
          );
          return {
            ...entry,
            position: snapped.position,
            rotation: snapped.rotation,
          };
        }
        return { ...entry, position };
      }),
    })),

  updateItemRotation: (id, rotation) =>
    set((state) => ({
      items: state.items.map((entry) =>
        entry.id === id ? { ...entry, rotation } : entry
      ),
    })),

  setSelected: (id) =>
    set((state) => ({
      selectedId: id,
      selectedWallId: null,
      tool: id != null ? "select" : state.tool,
    })),
  setSelectedWall: (id) =>
    set({ selectedWallId: id, selectedId: null }),
  setTool: (tool) =>
    set((state) => ({
      tool,
      wallDraft: null,
      pendingType: tool === "place" ? state.pendingType : null,
      ...(tool === "wall" || tool === "place"
        ? { selectedId: null as number | null, selectedWallId: null as number | null }
        : {}),
    })),
  placeWallPoint: (x, z) =>
    set((state) => {
      const point = snapPoint(x, z);
      if (!state.wallDraft) {
        return { wallDraft: point, selectedWallId: null, selectedId: null };
      }
      const [sx, sz] = state.wallDraft;
      if (sx === point[0] && sz === point[1]) return state;
      const id = Date.now() + Math.random();
      return {
        walls: [...state.walls, wall(state.wallDraft, point, id)],
        wallDraft: point, // continue drawing chained walls
        selectedWallId: id,
      };
    }),
  cancelWallDraft: () => set({ wallDraft: null }),
  clearWalls: () =>
    set({ walls: [], wallDraft: null, selectedWallId: null }),
  loadRoomPlan: (planName) =>
    set(() => {
      const plan = ROOM_PLANS[planName] || ROOM_PLANS.Open;
      return {
        walls: plan.map((entry, index) =>
          wall(entry.start, entry.end, Date.now() + index)
        ),
        wallDraft: null,
        selectedWallId: null,
        tool: "select",
      };
    }),

  setTransformMode: (mode) => set({ transformMode: mode }),
  setActiveCategory: (category) => set({ activeCategory: category }),

  removeSelected: () =>
    set((state) => {
      if (state.selectedWallId != null) {
        return {
          walls: state.walls.filter((w) => w.id !== state.selectedWallId),
          selectedWallId: null,
          wallDraft: null,
        };
      }
      if (state.selectedId == null) return state;
      return {
        items: state.items.filter((entry) => entry.id !== state.selectedId),
        selectedId: null,
      };
    }),

  clearAll: () =>
    set({
      items: [],
      selectedId: null,
      selectedWallId: null,
      wallDraft: null,
      pendingType: null,
      tool: "select",
    }),

  duplicateSelected: () =>
    set((state) => {
      const selected = state.items.find((entry) => entry.id === state.selectedId);
      if (!selected) return state;
      const id = Date.now() + Math.random();
      return {
        items: [
          ...state.items,
          {
            ...selected,
            id,
            position: [
              selected.position[0] + 0.8,
              0,
              selected.position[2] + 0.8,
            ],
          },
        ],
        selectedId: id,
        transformMode: 'translate',
      };
    }),

  nudgeSelected: (dx, dz) =>
    set((state) => {
      if (state.selectedId == null) return state;
      return {
        items: state.items.map((entry) =>
          entry.id === state.selectedId
            ? {
                ...entry,
                position: [entry.position[0] + dx, 0, entry.position[2] + dz],
              }
            : entry
        ),
      };
    }),

  rotateSelected: (deltaY) =>
    set((state) => {
      if (state.selectedId == null) return state;
      return {
        items: state.items.map((entry) =>
          entry.id === state.selectedId
            ? {
                ...entry,
                rotation: [
                  entry.rotation[0],
                  entry.rotation[1] + deltaY,
                  entry.rotation[2],
                ],
              }
            : entry
        ),
      };
    }),

  toggleView: () =>
    set((state) => ({
      viewMode: state.viewMode === '3D' ? '2D' : '3D',
    })),
  setBrandColor: (color) => set({ brandColor: color }),
  toggleFireSafety: () =>
    set((state) => ({ isFireSafetyOn: !state.isFireSafetyOn })),

  loadTemplate: (templateName) =>
    set(() => {
      const templateItems = TEMPLATES[templateName] || [];
      return {
        items: templateItems.map((entry, index) => ({
          ...entry,
          id: Date.now() + index,
        })),
        selectedId: null,
      };
    }),

  startExport: () => set({ isExporting: true }),
  finishExport: () => set({ isExporting: false }),
}));
