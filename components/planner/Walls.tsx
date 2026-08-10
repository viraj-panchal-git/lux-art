"use client";

import { useState } from "react";
import { useThree } from "@react-three/fiber";
import { snapPoint, usePlannerStore, type WallSegment } from "./store";
import {
  WALL_HEIGHT,
  WALL_THICKNESS,
  buildWallSlabs,
  openingsForWall,
} from "./wallOpenings";

const HALF = WALL_HEIGHT / 2;

function WallMesh({
  segment,
  selected,
  onSelect,
}: {
  segment: WallSegment;
  selected: boolean;
  onSelect: () => void;
}) {
  const items = usePlannerStore((s) => s.items);
  const dx = segment.end[0] - segment.start[0];
  const dz = segment.end[1] - segment.start[1];
  const length = Math.hypot(dx, dz);
  if (length < 0.05) return null;

  const midX = (segment.start[0] + segment.end[0]) / 2;
  const midZ = (segment.start[1] + segment.end[1]) / 2;
  const angle = Math.atan2(dx, dz);
  const openings = openingsForWall(segment, items);
  const slabs = buildWallSlabs(length, openings);

  return (
    <group
      position={[midX, 0, midZ]}
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {slabs.map((slab, i) => (
        <mesh
          key={i}
          position={[0, slab.y, slab.z]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[WALL_THICKNESS, slab.height, slab.depth]} />
          <meshStandardMaterial
            color={selected ? "#A68B5B" : "#e8e0d4"}
            roughness={0.9}
          />
        </mesh>
      ))}
      {/* Floor guide line under solid spans */}
      {slabs
        .filter((s) => s.y < 0.2 || s.height > WALL_HEIGHT * 0.9)
        .map((slab, i) => (
          <mesh
            key={`g-${i}`}
            position={[0, 0.015, slab.z]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[WALL_THICKNESS + 0.08, slab.depth]} />
            <meshBasicMaterial
              color={selected ? "#A68B5B" : "#8a7a66"}
              transparent
              opacity={0.45}
            />
          </mesh>
        ))}
    </group>
  );
}

function DraftPreview({
  start,
  cursor,
}: {
  start: [number, number];
  cursor: [number, number] | null;
}) {
  if (!cursor) return null;
  const dx = cursor[0] - start[0];
  const dz = cursor[1] - start[1];
  const length = Math.hypot(dx, dz);
  if (length < 0.05) return null;

  const midX = (start[0] + cursor[0]) / 2;
  const midZ = (start[1] + cursor[1]) / 2;
  const angle = Math.atan2(dx, dz);

  return (
    <group position={[midX, HALF, midZ]} rotation={[0, angle, 0]}>
      <mesh>
        <boxGeometry args={[WALL_THICKNESS * 0.7, WALL_HEIGHT, length]} />
        <meshStandardMaterial
          color="#A68B5B"
          transparent
          opacity={0.45}
          roughness={1}
        />
      </mesh>
    </group>
  );
}

function DrawPlane() {
  const tool = usePlannerStore((s) => s.tool);
  const wallDraft = usePlannerStore((s) => s.wallDraft);
  const placeWallPoint = usePlannerStore((s) => s.placeWallPoint);
  const { controls } = useThree();
  const [cursor, setCursor] = useState<[number, number] | null>(null);

  if (tool !== "wall") return null;

  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.001, 0]}
        onPointerDown={(e) => {
          e.stopPropagation();
          const orbit = controls as { enabled?: boolean } | null;
          if (orbit) orbit.enabled = false;
          placeWallPoint(e.point.x, e.point.z);
        }}
        onPointerUp={() => {
          const orbit = controls as { enabled?: boolean } | null;
          if (orbit) orbit.enabled = true;
        }}
        onPointerMove={(e) => {
          e.stopPropagation();
          setCursor(snapPoint(e.point.x, e.point.z));
        }}
        onPointerLeave={() => setCursor(null)}
      >
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {wallDraft && <DraftPreview start={wallDraft} cursor={cursor} />}

      {wallDraft && (
        <mesh position={[wallDraft[0], 0.05, wallDraft[1]]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color="#A68B5B" />
        </mesh>
      )}
    </>
  );
}

/** Click floor to drop the item picked from the library. */
export function PlacePlane() {
  const tool = usePlannerStore((s) => s.tool);
  const pendingType = usePlannerStore((s) => s.pendingType);
  const placePendingAt = usePlannerStore((s) => s.placePendingAt);
  const { controls } = useThree();

  if (tool !== "place" || !pendingType) return null;

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.002, 0]}
      onPointerDown={(e) => {
        e.stopPropagation();
        const orbit = controls as { enabled?: boolean } | null;
        if (orbit) orbit.enabled = false;
        placePendingAt(e.point.x, e.point.z);
        queueMicrotask(() => {
          if (orbit) orbit.enabled = true;
        });
      }}
    >
      <planeGeometry args={[40, 40]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

export function WallsRenderer() {
  const walls = usePlannerStore((s) => s.walls);
  const selectedWallId = usePlannerStore((s) => s.selectedWallId);
  const setSelectedWall = usePlannerStore((s) => s.setSelectedWall);
  const tool = usePlannerStore((s) => s.tool);

  return (
    <group>
      {walls.map((segment) => (
        <WallMesh
          key={segment.id}
          segment={segment}
          selected={selectedWallId === segment.id}
          onSelect={() => {
            if (tool === "wall" || tool === "place") return;
            setSelectedWall(segment.id);
          }}
        />
      ))}
      <DrawPlane />
      <PlacePlane />
    </group>
  );
}
