"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import {
  AirVent,
  Armchair,
  Bath,
  BedDouble,
  BookOpen,
  Box,
  Columns3,
  DoorClosed,
  DoorOpen,
  FileDown,
  Flame,
  Frame,
  Lamp,
  LayoutPanelLeft,
  MessageCircle,
  PanelLeftClose,
  PanelLeftOpen,
  PenLine,
  Refrigerator,
  Search,
  ShowerHead,
  Sofa,
  Sparkles,
  Sprout,
  Square,
  Table,
  Table2,
  TableProperties,
  Tv,
  Waves,
} from "lucide-react";
import { ROOM_PLANS, TEMPLATES, usePlannerStore } from "./store";
import { FurnitureRenderer } from "./Furniture";
import { WallsRenderer } from "./Walls";
import { EgressPaths } from "./EgressPaths";
import { ExportOverlay } from "./ExportOverlay";
import { ControlsGuide } from "./ControlsGuide";
import { SceneCaptureBridge } from "./captureView";
import { sharePlanner3DOnWhatsApp } from "./exportPlan";

const CATEGORIES = [
  {
    id: "Living",
    items: [
      { name: "Sofa", icon: Sofa },
      { name: "Sectional", icon: Sofa },
      { name: "Loveseat", icon: Sofa },
      { name: "Chaise", icon: Sofa },
      { name: "Coffee Table", icon: Table },
      { name: "Side Table", icon: Table },
      { name: "Console Table", icon: Table2 },
      { name: "Sideboard", icon: Table2 },
      { name: "Accent Chair", icon: Armchair },
      { name: "Ottoman", icon: Square },
      { name: "Bench", icon: Square },
      { name: "TV Stand", icon: Tv },
      { name: "Bookshelf", icon: BookOpen },
      { name: "Floor Lamp", icon: Lamp },
      { name: "Pendant Light", icon: Lamp },
      { name: "Fireplace", icon: Flame },
      { name: "Wall Art", icon: Frame },
      { name: "Rug", icon: Waves },
      { name: "Plant", icon: Sprout },
      { name: "AC Unit", icon: AirVent },
      { name: "Partition", icon: Columns3 },
      { name: "Door", icon: DoorOpen },
      { name: "Window", icon: LayoutPanelLeft },
    ],
  },
  {
    id: "Dining",
    items: [
      { name: "Dining Table", icon: Table2 },
      { name: "Round Table", icon: Table },
      { name: "Dining Chair", icon: Armchair },
      { name: "Bar Stool", icon: Armchair },
      { name: "Kitchen Island", icon: TableProperties },
      { name: "Kitchen Cabinet", icon: TableProperties },
      { name: "Fridge", icon: Refrigerator },
      { name: "Sink", icon: Bath },
      { name: "Pendant Light", icon: Lamp },
      { name: "Sideboard", icon: Table2 },
    ],
  },
  {
    id: "Office",
    items: [
      { name: "Office Desk", icon: TableProperties },
      { name: "Office Chair", icon: Armchair },
      { name: "Reception Desk", icon: Table2 },
      { name: "Bookshelf", icon: BookOpen },
      { name: "AC Unit", icon: AirVent },
    ],
  },
  {
    id: "Bedroom",
    items: [
      { name: "Double Bed", icon: BedDouble },
      { name: "King Bed", icon: BedDouble },
      { name: "Single Bed", icon: BedDouble },
      { name: "Nightstand", icon: Table },
      { name: "Dresser", icon: Table2 },
      { name: "Wardrobe", icon: DoorClosed },
      { name: "Mirror", icon: Frame },
      { name: "Bench", icon: Square },
      { name: "Vanity", icon: Sparkles },
    ],
  },
  {
    id: "Kids",
    items: [
      { name: "Kids Bed", icon: BedDouble },
      { name: "Crib", icon: BedDouble },
      { name: "Play Table", icon: Table },
      { name: "Toy Box", icon: Box },
      { name: "Bean Bag", icon: Square },
      { name: "Bookshelf", icon: BookOpen },
      { name: "Rug", icon: Waves },
      { name: "Plant", icon: Sprout },
    ],
  },
  {
    id: "Bath",
    items: [
      { name: "Bathtub", icon: Bath },
      { name: "Shower", icon: ShowerHead },
      { name: "Toilet", icon: Bath },
      { name: "Vanity", icon: Sparkles },
      { name: "Mirror", icon: Frame },
      { name: "Plant", icon: Sprout },
    ],
  },
] as const;

function usePlannerHotkeys() {
  const removeSelected = usePlannerStore((state) => state.removeSelected);
  const duplicateSelected = usePlannerStore((state) => state.duplicateSelected);
  const nudgeSelected = usePlannerStore((state) => state.nudgeSelected);
  const rotateSelected = usePlannerStore((state) => state.rotateSelected);
  const setTransformMode = usePlannerStore((state) => state.setTransformMode);
  const cancelWallDraft = usePlannerStore((state) => state.cancelWallDraft);
  const cancelPlacement = usePlannerStore((state) => state.cancelPlacement);
  const setTool = usePlannerStore((state) => state.setTool);
  const selectedId = usePlannerStore((state) => state.selectedId);
  const selectedWallId = usePlannerStore((state) => state.selectedWallId);
  const tool = usePlannerStore((state) => state.tool);
  const wallDraft = usePlannerStore((state) => state.wallDraft);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        if (wallDraft) cancelWallDraft();
        else if (tool === "place") cancelPlacement();
        else if (tool === "wall") setTool("select");
        return;
      }

      if (e.key === "w" || e.key === "W") {
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          setTool(tool === "wall" ? "select" : "wall");
          return;
        }
      }

      if (selectedId == null && selectedWallId == null) return;

      const step = e.shiftKey ? 1 : 0.25;
      const rotStep = e.shiftKey ? Math.PI / 2 : Math.PI / 12;

      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        removeSelected();
      } else if (selectedId != null && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicateSelected();
      } else if (selectedId != null && (e.key === "m" || e.key === "M")) {
        setTransformMode("translate");
      } else if (selectedId != null && (e.key === "r" || e.key === "R")) {
        if (e.shiftKey) {
          e.preventDefault();
          rotateSelected(Math.PI / 2);
        } else setTransformMode("rotate");
      } else if (selectedId != null && (e.key === "q" || e.key === "Q")) {
        e.preventDefault();
        rotateSelected(-rotStep);
      } else if (selectedId != null && (e.key === "e" || e.key === "E")) {
        e.preventDefault();
        rotateSelected(rotStep);
      } else if (selectedId != null && e.key === "ArrowLeft") {
        e.preventDefault();
        nudgeSelected(-step, 0);
      } else if (selectedId != null && e.key === "ArrowRight") {
        e.preventDefault();
        nudgeSelected(step, 0);
      } else if (selectedId != null && e.key === "ArrowUp") {
        e.preventDefault();
        nudgeSelected(0, -step);
      } else if (selectedId != null && e.key === "ArrowDown") {
        e.preventDefault();
        nudgeSelected(0, step);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    selectedId,
    selectedWallId,
    tool,
    wallDraft,
    removeSelected,
    duplicateSelected,
    nudgeSelected,
    rotateSelected,
    setTransformMode,
    cancelWallDraft,
    cancelPlacement,
    setTool,
  ]);
}

function ToolButton({
  active,
  onClick,
  disabled,
  label,
  children,
  tone = "default",
}: {
  active?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  label: string;
  children: React.ReactNode;
  tone?: "default" | "danger" | "whatsapp" | "accent";
}) {
  const tones = {
    default: active
      ? "bg-champagne text-charcoal"
      : "bg-white/5 text-ivory/85 hover:bg-white/10 border-white/10",
    danger:
      "bg-red-500/15 text-red-100 hover:bg-red-500 hover:text-white border-red-400/30",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe57] border-transparent",
    accent: "bg-champagne text-charcoal hover:bg-ivory border-transparent",
  };

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${tones[tone]}`}
    >
      {children}
      <span className="hidden xl:inline">{label}</span>
    </button>
  );
}

function Sidebar({ open }: { open: boolean }) {
  const [query, setQuery] = useState("");
  const selectForPlacement = usePlannerStore((state) => state.selectForPlacement);
  const loadTemplate = usePlannerStore((state) => state.loadTemplate);
  const tool = usePlannerStore((state) => state.tool);
  const pendingType = usePlannerStore((state) => state.pendingType);
  const setTool = usePlannerStore((state) => state.setTool);
  const loadRoomPlan = usePlannerStore((state) => state.loadRoomPlan);
  const clearWalls = usePlannerStore((state) => state.clearWalls);
  const walls = usePlannerStore((state) => state.walls);
  const cancelWallDraft = usePlannerStore((state) => state.cancelWallDraft);

  const filteredCategories = CATEGORIES.map((entry) => ({
    ...entry,
    items: entry.items.filter((item) =>
      item.name.toLowerCase().includes(query.trim().toLowerCase())
    ),
  })).filter((entry) => entry.items.length > 0);

  if (!open) return null;

  return (
    <aside
      className="z-20 flex h-full min-h-0 w-[260px] shrink-0 flex-col border-r border-white/10 bg-[#1f1e1b] text-ivory"
      data-lenis-prevent
    >
      <div className="shrink-0 border-b border-white/10 px-4 py-4">
        <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">
          Home layout
        </p>
        {pendingType && (
          <p className="mt-2 text-[11px] text-champagne">
            Place {pendingType} — click the room · Esc to cancel
          </p>
        )}
        <div className="mt-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() =>
              tool === "wall" ? setTool("select") : setTool("wall")
            }
            className={`flex items-center justify-center gap-2 rounded-sm border px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors ${
              tool === "wall"
                ? "border-champagne bg-champagne text-charcoal"
                : "border-white/15 text-ivory/85 hover:border-champagne hover:bg-white/8"
            }`}
          >
            <PenLine size={14} />
            {tool === "wall" ? "Drawing walls…" : "Draw wall"}
          </button>
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(ROOM_PLANS).map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => loadRoomPlan(name)}
                className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] tracking-wide text-ivory/80 transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
              >
                {name}
              </button>
            ))}
            <button
              type="button"
              disabled={walls.length === 0}
              onClick={() => {
                cancelWallDraft();
                clearWalls();
              }}
              className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] tracking-wide text-ivory/45 transition-colors hover:border-red-400/40 hover:text-red-200 disabled:opacity-30"
            >
              Clear walls
            </button>
          </div>
        </div>
      </div>

      <div className="shrink-0 border-b border-white/10 px-4 py-3">
        <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">
          Templates
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {Object.keys(TEMPLATES).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setTool("select");
                loadTemplate(name);
              }}
              className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] tracking-wide text-ivory/80 transition-colors hover:border-champagne hover:bg-champagne hover:text-charcoal"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="shrink-0 border-b border-white/10 px-3 py-2.5">
        <label className="relative block">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-ivory/35"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search furniture…"
            className="w-full rounded-sm border border-white/10 bg-white/5 py-2 pr-3 pl-8 text-sm text-ivory placeholder:text-ivory/35 outline-none transition-colors focus:border-champagne/50"
          />
        </label>
      </div>

      <div
        className="planner-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2"
        data-lenis-prevent-wheel
        onWheel={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-3">
          {filteredCategories.length === 0 ? (
            <p className="px-2.5 py-6 text-center text-xs text-ivory/40">
              No furniture match
            </p>
          ) : (
            filteredCategories.map((entry) => (
              <div key={entry.id}>
                <p className="px-2.5 pb-1 pt-1 text-[10px] uppercase tracking-[0.18em] text-ivory/35">
                  {entry.id}
                </p>
                <div className="flex flex-col gap-0.5">
                  {entry.items.map((item) => (
                    <button
                      key={`${entry.id}-${item.name}`}
                      type="button"
                      onClick={() => selectForPlacement(item.name)}
                      className={`flex items-center gap-3 rounded-sm px-2.5 py-2 text-left transition-colors ${
                        pendingType === item.name
                          ? "bg-champagne/20 text-champagne"
                          : "hover:bg-white/8"
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-white/8 text-champagne">
                        <item.icon size={14} />
                      </span>
                      <span className="truncate text-sm text-ivory/90">
                        {item.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}

const FLOOR_SIZE = 16;
const PLANK_WIDTH = 0.9;
const PLANK_COLORS = ["#c9b49a", "#c2ad91", "#d0bb9f", "#bda789", "#cbb69c"];

function RoomFloor() {
  const plankCount = Math.ceil(FLOOR_SIZE / PLANK_WIDTH);

  return (
    <group>
      {/* Base slab */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[FLOOR_SIZE + 0.4, FLOOR_SIZE + 0.4]} />
        <meshStandardMaterial color="#b59a7c" roughness={0.92} />
      </mesh>

      {/* Wood planks */}
      {Array.from({ length: plankCount }, (_, i) => {
        const z = -FLOOR_SIZE / 2 + PLANK_WIDTH / 2 + i * PLANK_WIDTH;
        const color = PLANK_COLORS[i % PLANK_COLORS.length];
        return (
          <mesh
            key={i}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.01, z]}
            receiveShadow
          >
            <planeGeometry args={[FLOOR_SIZE, PLANK_WIDTH - 0.04]} />
            <meshStandardMaterial color={color} roughness={0.85} metalness={0.02} />
          </mesh>
        );
      })}

    </group>
  );
}

function Scene() {
  const viewMode = usePlannerStore((state) => state.viewMode);
  const setSelected = usePlannerStore((state) => state.setSelected);
  const setSelectedWall = usePlannerStore((state) => state.setSelectedWall);
  const tool = usePlannerStore((state) => state.tool);

  return (
    <Canvas
      shadows
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      camera={{ position: [5.5, 4.8, 5.5], fov: 42 }}
      onPointerMissed={() => {
        setSelected(null);
        setSelectedWall(null);
      }}
      className={`bg-[radial-gradient(ellipse_at_top,_#ddd6cb_0%,_#cfc6b8_55%,_#b8aea0_100%)] ${
        tool === "wall" || tool === "place" ? "cursor-crosshair" : ""
      }`}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <hemisphereLight args={["#fff8ef", "#a89880", 0.4]} />

      <RoomFloor />
      <WallsRenderer />
      <FurnitureRenderer />
      <EgressPaths />
      <ContactShadows opacity={0.32} scale={FLOOR_SIZE} blur={2.4} far={8} />
      <SceneCaptureBridge />

      <OrbitControls
        makeDefault
        enableRotate={viewMode === "3D" && tool !== "wall" && tool !== "place"}
        maxPolarAngle={viewMode === "2D" ? 0.01 : Math.PI / 2.15}
        minDistance={3}
        maxDistance={16}
      />
    </Canvas>
  );
}

export default function SpacePlanner() {
  usePlannerHotkeys();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sharing, setSharing] = useState(false);

  const viewMode = usePlannerStore((state) => state.viewMode);
  const startExport = usePlannerStore((state) => state.startExport);
  const items = usePlannerStore((state) => state.items);
  const walls = usePlannerStore((state) => state.walls);
  const tool = usePlannerStore((state) => state.tool);
  const pendingType = usePlannerStore((state) => state.pendingType);
  const brandColor = usePlannerStore((state) => state.brandColor);

  const handleWhatsApp = async () => {
    if (sharing || items.length === 0) return;
    setSharing(true);
    try {
      await sharePlanner3DOnWhatsApp(items, brandColor);
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#171614] font-sans text-foreground">
      <header className="z-30 flex items-center justify-between gap-4 border-b border-white/10 bg-charcoal px-4 py-3 text-ivory md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="rounded-sm border border-white/10 p-2 text-ivory/80 hover:bg-white/10"
            aria-label={sidebarOpen ? "Hide library" : "Show library"}
          >
            {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Box size={15} className="text-champagne" />
              <p className="truncate text-[11px] font-medium uppercase tracking-[0.28em]">
                LuxLayer Planner
              </p>
            </div>
            <p className="mt-1 hidden text-[11px] text-ivory/45 sm:block">
              {tool === "wall"
                ? "Wall mode · click floor to draw rooms"
                : tool === "place" && pendingType
                  ? `Click the floor to place ${pendingType}`
                  : `${items.length} pieces · ${walls.length} walls · ${viewMode}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ToolButton label="Export" onClick={startExport}>
            <FileDown size={14} />
          </ToolButton>
          <ToolButton
            label={sharing ? "Sending…" : "WhatsApp"}
            tone="whatsapp"
            disabled={items.length === 0 || sharing}
            onClick={() => void handleWhatsApp()}
          >
            <MessageCircle size={14} />
          </ToolButton>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1">
        <Sidebar open={sidebarOpen} />
        <div className="relative min-w-0 flex-1">
          <Scene />
          <ControlsGuide />
        </div>
      </div>

      <ExportOverlay />
    </div>
  );
}
