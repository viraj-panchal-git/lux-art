"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { WHY_POINTS } from "@/lib/data";

export function WhyLuxLayer() {
  return (
    <section className="section-pad bg-surface">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn><p className="luxury-eyebrow text-champagne">The LuxLayer Difference</p><h2 className="luxury-heading mt-4 max-w-xl text-4xl text-foreground md:text-6xl">Luxury is a standard, not an add-on.</h2></FadeIn>
        <div className="mt-14 grid border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {WHY_POINTS.map((point, index) => (
            <FadeIn key={point.title} delay={index * 0.05} className="border-b border-border py-8 md:px-8 md:odd:border-r md:first:pl-0 lg:border-r">
              <p className="luxury-eyebrow text-muted">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="luxury-heading mt-4 text-2xl text-foreground">{point.title}</h3>
              <p className="luxury-body mt-3 max-w-sm text-muted">{point.body}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
