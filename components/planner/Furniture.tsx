"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TransformControls } from "@react-three/drei";
import { ThreeEvent, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePlannerStore, type FurnitureItem } from "./store";
import { renderFurnitureModel } from "./furnitureModels";

function FurnitureItem({ item }: { item: FurnitureItem }) {
  const setSelected = usePlannerStore((state) => state.setSelected);
  const selectedId = usePlannerStore((state) => state.selectedId);
  const brandColor = usePlannerStore((state) => state.brandColor);
  const transformMode = usePlannerStore((state) => state.transformMode);
  const updateItemPosition = usePlannerStore((state) => state.updateItemPosition);
  const updateItemRotation = usePlannerStore((state) => state.updateItemRotation);
  const groupRef = useRef<THREE.Group>(null);
  const [dragging, setDragging] = useState(false);
  const { camera, gl, controls } = useThree();
  const floorPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    []
  );
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointer = useMemo(() => new THREE.Vector2(), []);
  const hitPoint = useMemo(() => new THREE.Vector3(), []);
  const isSelected = selectedId === item.id;

  const projectToFloor = (clientX: number, clientY: number) => {
    const rect = gl.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(floorPlane, hitPoint)) {
      updateItemPosition(item.id, [hitPoint.x, 0, hitPoint.z]);
    }
  };

  const setOrbitEnabled = (enabled: boolean) => {
    const orbit = controls as { enabled?: boolean } | null;
    if (orbit) orbit.enabled = enabled;
  };

  useEffect(() => {
    if (!dragging) return;

    const onMove = (e: PointerEvent) => {
      projectToFloor(e.clientX, e.clientY);
    };
    const onUp = () => {
      setDragging(false);
      setOrbitEnabled(true);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      setOrbitEnabled(true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- drag session binds once
  }, [dragging, item.id]);

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setSelected(item.id);
    if (transformMode !== "translate") return;
    setOrbitEnabled(false);
    setDragging(true);
    projectToFloor(e.clientX, e.clientY);
  };

  const groupContent = (
    <group
      ref={groupRef}
      position={item.position}
      rotation={item.rotation}
      onPointerDown={onPointerDown}
    >
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[1.8, 1.1, 1.8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {renderFurnitureModel(item.type, {
        color: brandColor,
        selected: isSelected,
      })}
    </group>
  );

  if (isSelected && transformMode === "rotate") {
    return (
      <TransformControls
        mode="rotate"
        size={1.25}
        onObjectChange={() => {
          if (!groupRef.current) return;
          const rot = groupRef.current.rotation;
          updateItemRotation(item.id, [rot.x, rot.y, rot.z]);
        }}
      >
        {groupContent}
      </TransformControls>
    );
  }

  return groupContent;
}

export function FurnitureRenderer() {
  const items = usePlannerStore((state) => state.items);
  const tool = usePlannerStore((state) => state.tool);

  return (
    <group raycast={tool === "wall" || tool === "place" ? () => null : undefined}>
      {items.map((item) => (
        <FurnitureItem key={item.id} item={item} />
      ))}
    </group>
  );
}
