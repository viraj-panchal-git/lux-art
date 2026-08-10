"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { usePlannerStore } from './store';

export function EgressPaths() {
  const isFireSafetyOn = usePlannerStore((state) => state.isFireSafetyOn);
  const lineRef = useRef<THREE.Line>(null);

  useFrame((_state, delta) => {
    const material = lineRef.current?.material;
    if (material && !Array.isArray(material) && 'dashOffset' in material) {
      (material as THREE.LineDashedMaterial).dashOffset -= delta * 2;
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
        ref={lineRef}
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
