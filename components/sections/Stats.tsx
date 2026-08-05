"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { STATS } from "@/lib/constants";

export function Stats() {
  return (
    <section className="bg-layer py-12 md:py-16">
      <div className="page-gutter mx-auto grid max-w-[1600px] gap-8 border-y border-border py-8 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <FadeIn key={stat.label} delay={index * 0.06}>
            <p className="luxury-heading text-3xl text-foreground md:text-4xl">{stat.value}</p>
            <p className="luxury-eyebrow mt-3 text-muted">{stat.label}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
