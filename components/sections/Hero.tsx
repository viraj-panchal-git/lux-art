"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { IMAGES } from "@/lib/data";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.55], [0, -40]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.28, 0.5]);

  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <motion.div style={{ scale: imageScale }} className="absolute inset-0">
        <SafeImage
          src={IMAGES.hero}
          alt="Luxury interior living space with warm lighting and refined materials"
          fill
          priority
          sizes="100vw"
          quality={90}
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-background"
        aria-hidden="true"
      />

      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 page-gutter mx-auto max-w-4xl text-center"
      >
        <FadeIn delay={0.15}>
          <p className="luxury-eyebrow mb-5 text-muted">Lux Layer Interiors</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h1 className="luxury-heading text-[2.35rem] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Spaces Designed
            <br />
            to Be Remembered.
          </h1>
        </FadeIn>

        <FadeIn delay={0.25}>
          <p className="luxury-body mx-auto mt-5 max-w-xl text-sm text-secondary md:text-base">
            We create timeless interiors where architecture, materials, and light
            come together beautifully.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-8">
            <Button href="/projects" variant="primary">
              View Our Work
            </Button>
          </div>
        </FadeIn>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <FadeIn delay={0.5}>
          <div className="flex flex-col items-center gap-3">
            <span className="luxury-eyebrow text-muted">Scroll</span>
            <span className="block h-10 w-px bg-border" aria-hidden="true" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
