"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { usePlannerStore } from "./store";

type DashedLineMaterial = {
  dashOffset?: number;
};

export function EgressPaths() {
  const isFireSafetyOn = usePlannerStore((state) => state.isFireSafetyOn);
  // drei <Line> is Line2, not THREE.Line
  const lineRef = useRef<{ material?: DashedLineMaterial | DashedLineMaterial[] }>(
    null
  );

  useFrame((_state, delta) => {
    const material = lineRef.current?.material;
    if (!material || Array.isArray(material)) return;
    if (typeof material.dashOffset === "number") {
      material.dashOffset -= delta * 2;
    }
  });

  if (!isFireSafetyOn) return null;

  const points = [
    [0, 0.02, 0],
    [-4, 0.02, 0],
    [-4, 0.02, 4],
    [-8, 0.02, 4],
  ].map((p) => new THREE.Vector3(...(p as [number, number, number])));

  return (
    <>
      <Line
        ref={lineRef as never}
        points={points}
        color="#ff4444"
        lineWidth={4}
        dashed
        dashSize={0.5}
        gapSize={0.3}
      />

      <mesh position={[-8, 0.5, 4]}>
        <boxGeometry args={[0.2, 1, 2]} />
        <meshStandardMaterial
          color="#ff0000"
          emissive="#ff0000"
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
    </>
  );
}
