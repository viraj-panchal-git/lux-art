"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { LUXURY_EASE, viewportConfig } from "./motion-variants";

interface MaskRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
}

export function MaskReveal({
  children,
  delay = 0,
  className = "",
  ...props
}: MaskRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={viewportConfig}
        transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className = "", delay = 0 }: ImageRevealProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={viewportConfig}
        transition={{ duration: 1.4, delay, ease: LUXURY_EASE }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 origin-left bg-background"
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
      />
    </div>
  );
}
