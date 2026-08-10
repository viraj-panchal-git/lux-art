export const PLANNER_CONTROLS = [
  {
    keys: "Library click",
    action: "Pick item, then click floor to place",
  },
  {
    keys: "W",
    action: "Toggle draw-wall mode",
  },
  {
    keys: "Click",
    action: "Place wall corners (in wall mode)",
  },
  {
    keys: "Esc",
    action: "Cancel place / finish wall / exit",
  },
  {
    keys: "Drag",
    action: "Move furniture on the floor",
  },
  {
    keys: "↑ ↓ ← →",
    action: "Nudge 0.25m",
  },
  {
    keys: "Shift + Arrows",
    action: "Nudge 1m",
  },
  {
    keys: "Q / E",
    action: "Rotate left / right",
  },
  {
    keys: "Shift + R",
    action: "Snap rotate 90°",
  },
  {
    keys: "Delete",
    action: "Remove selected piece or wall",
  },
  {
    keys: "Ctrl + D",
    action: "Duplicate selected item",
  },
] as const;
