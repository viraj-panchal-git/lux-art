"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { TRUST_BADGES } from "@/lib/constants";

export function TrustStrip() {
  return (
    <section className="border-b border-border bg-surface">
      <div className="page-gutter mx-auto max-w-[1600px] py-10 md:py-12">
        <FadeIn>
          <ul className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
            {TRUST_BADGES.map((badge) => (
              <li key={badge.label} className="text-center lg:text-left">
                <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal">
                  {badge.label}
                </p>
                <p className="mt-2 text-xs text-muted">{badge.detail}</p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
