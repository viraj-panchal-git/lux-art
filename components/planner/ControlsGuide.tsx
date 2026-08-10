"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle, Keyboard, X } from "lucide-react";
import { PLANNER_CONTROLS } from "@/lib/planner-controls";

const STORAGE_KEY = "luxlayer-planner-controls-seen";

export function ControlsGuide() {
  const [open, setOpen] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    setOpen(!seen);
    setHydrated(true);
  }, []);

  const dismiss = () => {
    setOpen(false);
    window.localStorage.setItem(STORAGE_KEY, "1");
  };

  if (!hydrated) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="absolute bottom-5 left-5 z-30 flex items-center gap-2 rounded-sm border border-border bg-ivory/95 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal shadow-lg backdrop-blur transition-colors hover:border-champagne"
        aria-label="Show design controls"
      >
        <Keyboard size={14} className="text-champagne" />
        Controls
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            className="absolute bottom-16 left-5 z-40 w-[min(100%-2.5rem,360px)] overflow-hidden rounded-sm border border-border bg-ivory shadow-[0_24px_60px_rgba(20,19,18,0.18)]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 bg-charcoal px-4 py-3 text-ivory">
              <div className="flex items-start gap-2">
                <HelpCircle size={18} className="mt-0.5 text-champagne" />
                <div>
                  <p className="text-sm tracking-wide">How to design</p>
                  <p className="mt-0.5 text-[11px] text-ivory/60">
                    Select a piece, then use these controls
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-sm p-1 text-ivory/70 hover:bg-white/10 hover:text-ivory"
                aria-label="Close controls guide"
              >
                <X size={16} />
              </button>
            </div>

            <ul className="max-h-[45vh] space-y-2 overflow-y-auto p-4">
              {PLANNER_CONTROLS.map((control) => (
                <li
                  key={control.keys}
                  className="flex items-center justify-between gap-3 border-b border-border/70 pb-2 last:border-0 last:pb-0"
                >
                  <kbd className="shrink-0 rounded-sm border border-champagne/40 bg-champagne/10 px-2 py-1 font-mono text-[11px] font-semibold text-charcoal">
                    {control.keys}
                  </kbd>
                  <span className="text-right text-xs text-muted">
                    {control.action}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-4 py-3">
              <button
                type="button"
                onClick={dismiss}
                className="w-full rounded-sm bg-champagne px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-champagne"
              >
                Start designing
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
