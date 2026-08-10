"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

type CaptureFn = () => string | null;

let captureFn: CaptureFn | null = null;

/** Grab a PNG data-URL of the live 3D WebGL view. */
export function capturePlanner3DView(): string | null {
  return captureFn?.() ?? null;
}

/** Registers the active R3F renderer so WhatsApp/export can snapshot it. */
export function SceneCaptureBridge() {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    captureFn = () => {
      try {
        gl.render(scene, camera);
        return gl.domElement.toDataURL("image/png");
      } catch {
        return null;
      }
    };
    return () => {
      captureFn = null;
    };
  }, [gl, scene, camera]);

  return null;
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const anchor = document.createElement("a");
  anchor.href = dataUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}
