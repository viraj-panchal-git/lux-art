"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { LUXURY_EASE, viewportConfig } from "@/components/animations/motion-variants";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section aria-label="Testimonials" className="bg-layer py-12 md:py-16">
      <div className="page-gutter mx-auto max-w-[1100px]">
        <Reveal>
          <p className="luxury-eyebrow text-muted">Client Voices</p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-0 border-t border-border md:mt-8 md:grid-cols-2">
          {TESTIMONIALS.map((item, index) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.7, delay: Math.min(index * 0.05, 0.15), ease: LUXURY_EASE }}
              className={`border-b border-border py-6 md:py-7 ${
                index % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8"
              }`}
            >
              <p className="luxury-heading text-lg font-light text-foreground md:text-xl lg:leading-snug">
                <span className="text-muted/50" aria-hidden="true">
                  “
                </span>
                {item.quote}
              </p>
              <footer className="mt-4">
                <cite className="luxury-eyebrow not-italic text-muted">
                  {item.attribution}
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
