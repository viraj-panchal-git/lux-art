"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Download, MessageCircle } from "lucide-react";
import { usePlannerStore } from "./store";
import {
  capturePlanner3DView,
  downloadDataUrl,
} from "./captureView";
import { downloadFloorPlan, sharePlanner3DOnWhatsApp } from "./exportPlan";

export function ExportOverlay() {
  const isExporting = usePlannerStore((state) => state.isExporting);
  const finishExport = usePlannerStore((state) => state.finishExport);
  const items = usePlannerStore((state) => state.items);
  const walls = usePlannerStore((state) => state.walls);
  const brandColor = usePlannerStore((state) => state.brandColor);
  const [preview, setPreview] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!isExporting) {
      setPreview(null);
      setDownloaded(false);
      setStatus(null);
      return;
    }
    // Snapshot after the modal paints so the canvas is still visible behind blur
    const id = window.setTimeout(() => {
      setPreview(capturePlanner3DView());
    }, 80);
    return () => window.clearTimeout(id);
  }, [isExporting]);

  const handleDownload3D = () => {
    const dataUrl = preview || capturePlanner3DView();
    if (!dataUrl) {
      setStatus("Could not capture the 3D view.");
      return;
    }
    const stamp = new Date().toISOString().slice(0, 10);
    downloadDataUrl(dataUrl, `luxlayer-3d-view-${stamp}.png`);
    setDownloaded(true);
    setStatus("3D view saved as PNG.");
  };

  const handleDownload2D = () => {
    downloadFloorPlan(items, brandColor, walls);
    setStatus("2D floor plan SVG downloaded.");
  };

  const handleWhatsApp = async () => {
    if (sharing || items.length === 0) return;
    setSharing(true);
    setStatus("Capturing 3D view…");
    try {
      const result = await sharePlanner3DOnWhatsApp(items, brandColor);
      setStatus(result.message);
      if (result.ok) setDownloaded(true);
    } finally {
      setSharing(false);
    }
  };

  const handleClose = () => {
    setDownloaded(false);
    setStatus(null);
    finishExport();
  };

  return (
    <AnimatePresence>
      {isExporting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            className="w-[640px] max-w-[92vw] rounded-lg bg-white p-8 text-center shadow-2xl"
          >
            <h2 className="mb-1 text-2xl font-bold text-[#2C2C2C]">
              Share your 3D layout
            </h2>
            <p className="mb-6 text-sm text-gray-500">
              WhatsApp sends a snapshot of your live 3D room view — not a flat
              2D plan.
            </p>

            <div className="relative mb-6 flex h-64 w-full items-center justify-center overflow-hidden rounded-sm border border-gray-200 bg-[#1f1e1b]">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt="3D planner preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <p className="text-sm text-white/50">Capturing 3D view…</p>
              )}
            </div>

            {status && (
              <p className="mb-4 text-xs text-gray-500">{status}</p>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={handleDownload3D}
                disabled={items.length === 0}
                className="flex items-center justify-center gap-2 rounded-md bg-[#2C2C2C] px-5 py-3 font-bold text-white transition-colors hover:bg-[#D4AF37] hover:text-[#2C2C2C] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {downloaded ? <CheckCircle size={18} /> : <Download size={18} />}
                Save 3D PNG
              </button>
              <button
                type="button"
                onClick={() => void handleWhatsApp()}
                disabled={items.length === 0 || sharing}
                className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 font-bold text-white transition-colors hover:bg-[#1ebe57] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MessageCircle size={18} />
                {sharing ? "Sending…" : "Send 3D on WhatsApp"}
              </button>
            </motion.div>

            <button
              type="button"
              onClick={handleDownload2D}
              disabled={items.length === 0 && walls.length === 0}
              className="mt-4 text-xs text-gray-400 underline-offset-2 hover:text-[#2C2C2C] hover:underline disabled:opacity-40"
            >
              Also download 2D floor plan (SVG)
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="mt-3 block w-full text-sm text-gray-500 underline-offset-2 hover:text-[#2C2C2C] hover:underline"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
