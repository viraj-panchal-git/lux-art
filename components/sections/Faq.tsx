"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import type { FaqItem } from "@/lib/types";

export function Faq({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="section-pad bg-background">
      <div className="page-gutter mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Questions, Answered</p>
          <h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-6xl">
            Clarity before we begin.
          </h2>
        </FadeIn>
        <div className="border-t border-border">
          {faqs.map((faq, index) => (
            <FadeIn key={faq.question} delay={index * 0.04}>
              <details className="group border-b border-border py-6">
                <summary className="luxury-heading flex cursor-pointer list-none items-center justify-between gap-6 text-xl text-foreground">
                  <span>{faq.question}</span>
                  <span className="text-champagne transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="luxury-body max-w-2xl pt-4 text-muted">{faq.answer}</p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
