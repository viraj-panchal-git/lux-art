"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { IMAGES } from "@/lib/data";

export function BeforeAfter() {
  return (
    <section className="section-pad bg-background">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn><p className="luxury-eyebrow text-champagne">Transformation</p><h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-6xl">The potential was always there.</h2></FadeIn>
        <div className="mt-12 grid gap-px bg-border md:grid-cols-2">
          <FadeIn className="bg-surface"><div className="relative aspect-[4/5]"><Image src={IMAGES.beforeAfterBefore} alt="Interior before LuxLayer transformation" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover grayscale" /><p className="luxury-eyebrow absolute left-6 top-6 text-background">Before</p></div></FadeIn>
          <FadeIn delay={0.1} className="bg-surface"><div className="relative aspect-[4/5]"><Image src={IMAGES.beforeAfterAfter} alt="Interior after LuxLayer transformation" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /><p className="luxury-eyebrow absolute left-6 top-6 text-background">After</p></div></FadeIn>
        </div>
      </div>
    </section>
  );
}
