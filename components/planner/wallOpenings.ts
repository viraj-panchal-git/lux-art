import type { FurnitureItem, WallSegment } from "./store";

export const WALL_HEIGHT = 2.2;
export const WALL_THICKNESS = 0.12;

export const OPENING_SIZES: Record<
  string,
  { width: number; y0: number; y1: number }
> = {
  Door: { width: 1.0, y0: 0, y1: WALL_HEIGHT },
  Window: { width: 1.4, y0: 0.85, y1: 2.05 },
};

export type WallHit = {
  wall: WallSegment;
  t: number;
  point: [number, number];
  angle: number;
  dist: number;
  length: number;
};

/** Project a point onto a wall segment; returns null if outside the segment. */
export function projectOnWall(
  x: number,
  z: number,
  wall: WallSegment
): WallHit | null {
  const ax = wall.start[0];
  const az = wall.start[1];
  const bx = wall.end[0];
  const bz = wall.end[1];
  const abx = bx - ax;
  const abz = bz - az;
  const length = Math.hypot(abx, abz);
  if (length < 0.05) return null;

  const t = ((x - ax) * abx + (z - az) * abz) / (length * length);
  if (t < 0 || t > 1) return null;

  const px = ax + abx * t;
  const pz = az + abz * t;
  const dist = Math.hypot(x - px, z - pz);
  const angle = Math.atan2(abx, abz);

  return {
    wall,
    t,
    point: [px, pz],
    angle,
    dist,
    length,
  };
}

export function findNearestWall(
  x: number,
  z: number,
  walls: WallSegment[],
  maxDist = 1.25
): WallHit | null {
  let best: WallHit | null = null;
  for (const wall of walls) {
    const hit = projectOnWall(x, z, wall);
    if (!hit) continue;
    if (hit.dist > maxDist) continue;
    if (!best || hit.dist < best.dist) best = hit;
  }
  return best;
}

export type OpeningOnWall = {
  centerT: number;
  width: number;
  y0: number;
  y1: number;
  kind: string;
};

export function openingsForWall(
  wall: WallSegment,
  items: FurnitureItem[]
): OpeningOnWall[] {
  const openings: OpeningOnWall[] = [];
  for (const item of items) {
    const size = OPENING_SIZES[item.type];
    if (!size) continue;
    const hit = projectOnWall(item.position[0], item.position[2], wall);
    if (!hit || hit.dist > 0.35) continue;
    openings.push({
      centerT: hit.t,
      width: size.width,
      y0: size.y0,
      y1: size.y1,
      kind: item.type,
    });
  }
  return openings;
}

/** Solid wall slabs in local space: Z along length (-L/2..L/2), Y up from 0. */
export type WallSlab = {
  z: number;
  y: number;
  depth: number;
  height: number;
};

export function buildWallSlabs(
  length: number,
  openings: OpeningOnWall[]
): WallSlab[] {
  if (openings.length === 0) {
    return [
      {
        z: 0,
        y: WALL_HEIGHT / 2,
        depth: length,
        height: WALL_HEIGHT,
      },
    ];
  }

  const half = length / 2;
  type Edge = { t: number; kind: "start" | "end"; opening: OpeningOnWall };
  const edges: Edge[] = [];

  for (const opening of openings) {
    const halfW = opening.width / 2 / length;
    const t0 = Math.max(0, opening.centerT - halfW);
    const t1 = Math.min(1, opening.centerT + halfW);
    edges.push({ t: t0, kind: "start", opening });
    edges.push({ t: t1, kind: "end", opening });
  }

  edges.sort((a, b) => a.t - b.t || (a.kind === "end" ? -1 : 1));

  const slabs: WallSlab[] = [];
  let cursor = 0;
  const active: OpeningOnWall[] = [];

  const flushSolid = (t0: number, t1: number, y0: number, y1: number) => {
    if (t1 - t0 < 0.002) return;
    if (y1 - y0 < 0.02) return;
    const z0 = (t0 - 0.5) * length;
    const z1 = (t1 - 0.5) * length;
    slabs.push({
      z: (z0 + z1) / 2,
      y: (y0 + y1) / 2,
      depth: z1 - z0,
      height: y1 - y0,
    });
  };

  const emitRange = (t0: number, t1: number) => {
    if (t1 - t0 < 0.002) return;
    if (active.length === 0) {
      flushSolid(t0, t1, 0, WALL_HEIGHT);
      return;
    }
    // Merge active opening height gaps — cut the union of opening bands
    const bands = active
      .map((o) => [o.y0, o.y1] as [number, number])
      .sort((a, b) => a[0] - b[0]);
    let solidY = 0;
    for (const [y0, y1] of bands) {
      flushSolid(t0, t1, solidY, Math.min(y0, WALL_HEIGHT));
      solidY = Math.max(solidY, y1);
    }
    flushSolid(t0, t1, solidY, WALL_HEIGHT);
  };

  for (const edge of edges) {
    emitRange(cursor, edge.t);
    if (edge.kind === "start") active.push(edge.opening);
    else {
      const idx = active.indexOf(edge.opening);
      if (idx >= 0) active.splice(idx, 1);
    }
    cursor = edge.t;
  }
  emitRange(cursor, 1);

  // Keep half reference unused warning away — used conceptually
  void half;
  return slabs.filter((s) => s.depth > 0.02 && s.height > 0.02);
}

export function snapPlacementToWall(
  type: string,
  x: number,
  z: number,
  walls: WallSegment[]
): { position: [number, number, number]; rotation: [number, number, number] } {
  const isOpening = type in OPENING_SIZES;
  if (!isOpening) {
    return { position: [x, 0, z], rotation: [0, 0, 0] };
  }

  const hit = findNearestWall(x, z, walls, 1.5);
  if (!hit) {
    return { position: [x, 0, z], rotation: [0, 0, 0] };
  }

  // Keep opening inset from wall ends
  const margin = (OPENING_SIZES[type].width / 2 + 0.05) / hit.length;
  const t = Math.min(1 - margin, Math.max(margin, hit.t));
  const ax = hit.wall.start[0];
  const az = hit.wall.start[1];
  const bx = hit.wall.end[0];
  const bz = hit.wall.end[1];
  const px = ax + (bx - ax) * t;
  const pz = az + (bz - az) * t;

  return {
    position: [px, 0, pz],
    rotation: [0, hit.angle, 0],
  };
}
