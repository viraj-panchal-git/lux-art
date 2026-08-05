"use client";

import { FadeIn } from "@/components/animations/FadeIn";

export function GoogleReviews() {
  return (
    <section className="bg-background py-14 md:py-20">
      <FadeIn className="page-gutter mx-auto max-w-[1600px]">
        <div className="grid items-center gap-8 border-y border-border py-10 md:grid-cols-[auto_1fr] md:gap-14">
          <div><p className="luxury-heading text-6xl text-foreground">4.9</p><p className="mt-2 text-champagne">★★★★★</p></div>
          <div><p className="luxury-eyebrow text-champagne">Google Reviews</p><p className="luxury-heading mt-3 max-w-2xl text-2xl text-foreground md:text-3xl">Chosen for considered design, clear communication, and craftsmanship that endures.</p></div>
        </div>
      </FadeIn>
    </section>
  );
}
