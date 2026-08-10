import { WHATSAPP } from "@/lib/constants";
import {
  capturePlanner3DView,
  downloadDataUrl,
} from "./captureView";
import type { FurnitureItem, WallSegment } from "./store";

const FOOTPRINTS: Record<string, { w: number; d: number }> = {
  Sofa: { w: 2.2, d: 0.9 },
  Sectional: { w: 2.8, d: 2.0 },
  Loveseat: { w: 1.45, d: 0.8 },
  Chaise: { w: 0.9, d: 1.8 },
  "Coffee Table": { w: 1.2, d: 0.65 },
  "Side Table": { w: 0.55, d: 0.55 },
  "Console Table": { w: 1.8, d: 0.4 },
  Sideboard: { w: 2.0, d: 0.45 },
  "Accent Chair": { w: 0.7, d: 0.7 },
  Ottoman: { w: 0.7, d: 0.7 },
  Bench: { w: 1.4, d: 0.4 },
  "TV Stand": { w: 1.7, d: 0.42 },
  Bookshelf: { w: 1.15, d: 0.32 },
  "Floor Lamp": { w: 0.4, d: 0.4 },
  "Pendant Light": { w: 0.45, d: 0.45 },
  Rug: { w: 3.2, d: 2.2 },
  Plant: { w: 0.5, d: 0.5 },
  "Wall Art": { w: 1.2, d: 0.1 },
  Fireplace: { w: 1.6, d: 0.45 },
  Mirror: { w: 0.9, d: 0.1 },
  "AC Unit": { w: 1.1, d: 0.25 },
  Partition: { w: 0.2, d: 2.2 },
  Door: { w: 1.0, d: 0.2 },
  Window: { w: 1.6, d: 0.15 },
  "Dining Table": { w: 2, d: 1.1 },
  "Round Table": { w: 1.4, d: 1.4 },
  "Dining Chair": { w: 0.45, d: 0.45 },
  "Bar Stool": { w: 0.4, d: 0.4 },
  "Kitchen Island": { w: 2.2, d: 0.9 },
  "Kitchen Cabinet": { w: 2.4, d: 0.6 },
  Fridge: { w: 0.75, d: 0.7 },
  Sink: { w: 0.8, d: 0.55 },
  "Office Desk": { w: 1.6, d: 0.8 },
  "Office Chair": { w: 0.6, d: 0.6 },
  "Reception Desk": { w: 2.4, d: 0.7 },
  "Double Bed": { w: 2.1, d: 2.2 },
  "King Bed": { w: 2.4, d: 2.3 },
  "Single Bed": { w: 1.15, d: 2.05 },
  Nightstand: { w: 0.55, d: 0.45 },
  Dresser: { w: 1.5, d: 0.5 },
  Wardrobe: { w: 1.4, d: 0.55 },
  Vanity: { w: 1.2, d: 0.5 },
  Bathtub: { w: 1.8, d: 0.85 },
  Toilet: { w: 0.4, d: 0.65 },
  Shower: { w: 1.1, d: 0.9 },
  "Kids Bed": { w: 1.2, d: 1.8 },
  Crib: { w: 1.3, d: 0.7 },
  "Play Table": { w: 1.1, d: 0.7 },
  "Toy Box": { w: 0.8, d: 0.55 },
  "Bean Bag": { w: 0.9, d: 0.9 },
};

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inventoryLines(items: FurnitureItem[]) {
  const counts = items.reduce<Record<string, number>>((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([type, count]) => `${type} × ${count}`);
}

export function buildFloorPlanSvg(
  items: FurnitureItem[],
  brandColor: string,
  walls: WallSegment[] = []
): string {
  const size = 900;
  const roomMeters = 20;
  const scale = size / roomMeters;
  const toX = (x: number) => size / 2 + x * scale;
  const toY = (z: number) => size / 2 + z * scale;

  const gridLines: string[] = [];
  for (let i = 0; i <= roomMeters; i += 1) {
    const p = i * scale;
    const major = i % 5 === 0;
    const stroke = major ? "#cccccc" : "#e8e8e8";
    gridLines.push(
      `<line x1="${p}" y1="0" x2="${p}" y2="${size}" stroke="${stroke}" stroke-width="${major ? 1.5 : 0.75}" />`,
      `<line x1="0" y1="${p}" x2="${size}" y2="${p}" stroke="${stroke}" stroke-width="${major ? 1.5 : 0.75}" />`
    );
  }

  const wallLines = walls.map((segment) => {
    const x1 = toX(segment.start[0]);
    const y1 = toY(segment.start[1]);
    const x2 = toX(segment.end[0]);
    const y2 = toY(segment.end[1]);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2C2C2C" stroke-width="6" stroke-linecap="square" />`;
  });

  const furniture = items.map((item) => {
    const footprint = FOOTPRINTS[item.type] || { w: 1, d: 1 };
    const w = footprint.w * scale;
    const d = footprint.d * scale;
    const cx = toX(item.position[0]);
    const cy = toY(item.position[2]);
    const deg = (item.rotation[1] * 180) / Math.PI;
    const fill = item.type === "Plant" ? "#4a7c59" : brandColor;
    const label = escapeXml(item.type);

    return `
      <g transform="translate(${cx} ${cy}) rotate(${deg})">
        <rect x="${-w / 2}" y="${-d / 2}" width="${w}" height="${d}" rx="4" fill="${fill}" fill-opacity="0.85" stroke="#2C2C2C" stroke-width="1.5" />
        <text y="4" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#2C2C2C">${label}</text>
      </g>`;
  });

  const inventory = items
    .map(
      (item, index) =>
        `${index + 1}. ${escapeXml(item.type)} @ (${item.position[0].toFixed(1)}m, ${item.position[2].toFixed(1)}m)`
    )
    .join(" · ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size + 120}" viewBox="0 0 ${size} ${size + 120}">
  <rect width="100%" height="100%" fill="#FAF9F6"/>
  <text x="40" y="36" font-family="Georgia, serif" font-size="28" fill="#2C2C2C">LuxLayer Floor Plan</text>
  <text x="40" y="58" font-family="Arial, sans-serif" font-size="12" fill="#666">${items.length} items · ${walls.length} walls · Brand ${escapeXml(brandColor)} · ${new Date().toLocaleDateString()}</text>
  <g transform="translate(0 70)">
    <rect x="0" y="0" width="${size}" height="${size}" fill="#FAF9F6" stroke="#2C2C2C" stroke-width="2"/>
    ${gridLines.join("\n")}
    ${wallLines.join("\n")}
    ${furniture.join("\n")}
  </g>
  <text x="40" y="${size + 100}" font-family="Arial, sans-serif" font-size="11" fill="#666">${escapeXml(inventory || "Empty plan")}</text>
</svg>`;
}

export function downloadFloorPlan(
  items: FurnitureItem[],
  brandColor: string,
  walls: WallSegment[] = []
) {
  const svg = buildFloorPlanSvg(items, brandColor, walls);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `luxlayer-floor-plan-${stamp}.svg`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function buildWhatsAppMessage(
  items: FurnitureItem[],
  brandColor: string,
  viewUrl?: string | null
) {
  const inventory =
    inventoryLines(items)
      .map((line) => `• ${line}`)
      .join("\n") || "• (empty plan)";

  const lines = [
    "Hello LuxLayer Interiors — I designed a layout in the 3D Space Planner.",
    "",
    "Here is my 3D room view (not a 2D floor plan):",
    viewUrl || "(3D snapshot attached / downloaded — please open the image)",
    "",
    `Pieces: ${items.length}`,
    `Accent: ${brandColor}`,
    "",
    "Furniture list:",
    inventory,
    "",
    "Please review this 3D plan and help me with a consultation.",
  ];

  return lines.join("\n");
}

/**
 * Captures the live 3D canvas, uploads it when possible, and opens WhatsApp
 * with a message linking the 3D view image (not the 2D SVG plan).
 */
export async function sharePlanner3DOnWhatsApp(
  items: FurnitureItem[],
  brandColor: string
): Promise<{ ok: boolean; message: string }> {
  const dataUrl = capturePlanner3DView();
  if (!dataUrl) {
    return {
      ok: false,
      message: "Could not capture the 3D view. Try again in a moment.",
    };
  }

  const stamp = new Date().toISOString().slice(0, 10);
  downloadDataUrl(dataUrl, `luxlayer-3d-view-${stamp}.png`);

  let viewUrl: string | null = null;
  try {
    const res = await fetch("/api/planner-share", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: dataUrl }),
    });
    if (res.ok) {
      const data = (await res.json()) as { url?: string };
      viewUrl = data.url ?? null;
    }
  } catch {
    // Fall back to local download + text-only WhatsApp
  }

  const text = buildWhatsAppMessage(items, brandColor, viewUrl);
  window.open(
    `https://wa.me/${WHATSAPP.phone}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener,noreferrer"
  );

  return {
    ok: true,
    message: viewUrl
      ? "3D view uploaded — WhatsApp opened with the image link."
      : "3D snapshot downloaded — attach that PNG in WhatsApp if the link is missing.",
  };
}

/** @deprecated use sharePlanner3DOnWhatsApp */
export function openPlannerOnWhatsApp(
  items: FurnitureItem[],
  brandColor: string
) {
  void sharePlanner3DOnWhatsApp(items, brandColor);
}
