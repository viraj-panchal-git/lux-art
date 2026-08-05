"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import type { TestimonialItem } from "@/lib/types";

export function Testimonials({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  return (
    <section className="section-pad bg-layer">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Client Voices</p>
          <h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-6xl">
            Felt in the details.
          </h2>
        </FadeIn>
        <div className="mt-12 grid border-t border-border md:grid-cols-2">
          {testimonials.map((item, index) => (
            <FadeIn
              key={item.quote}
              delay={index * 0.06}
              className={`border-b border-border py-8 ${index % 2 === 0 ? "md:pr-10" : "md:pl-10"}`}
            >
              <p
                className="text-champagne"
                aria-label={`${item.rating ?? 5} out of 5 stars`}
              >
                ★★★★★
              </p>
              <blockquote className="luxury-heading mt-5 text-2xl leading-snug text-foreground md:text-3xl">
                “{item.quote}”
              </blockquote>
              <p className="luxury-eyebrow mt-6 text-muted">
                {item.attribution}
                {item.location ? ` · ${item.location}` : ""}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
