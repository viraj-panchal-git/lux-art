"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { PROCESS_STEPS } from "@/lib/data";

export function Process() {
  return (
    <section className="section-pad bg-surface">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn><p className="luxury-eyebrow text-champagne">Our Process</p><h2 className="luxury-heading mt-4 max-w-2xl text-4xl text-foreground md:text-6xl">A clear path from first conversation to handover.</h2></FadeIn>
        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <FadeIn key={step.number} delay={index * 0.05} className="border-t border-border pt-5">
              <p className="luxury-heading text-3xl text-champagne">{step.number}</p>
              <h3 className="luxury-heading mt-5 text-2xl text-foreground">{step.title}</h3>
              <p className="luxury-body mt-3 text-muted">{step.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
