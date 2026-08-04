"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { LUXURY_EASE, viewportConfig } from "@/components/animations/motion-variants";
import { Button } from "@/components/ui/Button";
import { PROCESS_STEPS, SERVICES } from "@/lib/data";

export function Services({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="services" aria-label="Services" className="section-pad bg-layer">
      <div className="page-gutter mx-auto max-w-[900px]">
        <Reveal>
          <p className="luxury-eyebrow text-muted">Expertise</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="luxury-heading mt-4 text-3xl text-foreground md:text-4xl lg:text-5xl">
            Services
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="luxury-body mt-4 max-w-lg text-sm text-secondary md:text-base">
            Minimal offerings. Maximum care. Typography does the work.
          </p>
        </Reveal>

        <div className="mt-10 md:mt-14">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.2), ease: LUXURY_EASE }}
              className="border-t border-border py-7 md:py-8"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between md:gap-16">
                <div className="flex items-baseline gap-5 md:gap-8">
                  <span className="luxury-eyebrow text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="luxury-heading text-2xl text-foreground md:text-3xl lg:text-4xl">
                    {service.title}
                  </h3>
                </div>
                <p className="luxury-body max-w-sm text-sm text-secondary md:text-right md:text-base">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="luxury-divider" />
        </div>

        <div className="mt-14 md:mt-16">
          <Reveal>
            <p className="luxury-eyebrow text-muted">Process</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.2), ease: LUXURY_EASE }}
              >
                <p className="luxury-eyebrow text-muted">
                  {String(step.step).padStart(2, "0")}
                </p>
                <h3 className="luxury-heading mt-4 text-xl text-foreground md:text-2xl">
                  {step.title}
                </h3>
                <p className="luxury-body mt-3 text-sm text-secondary">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {showCta && (
          <div className="mt-10 md:mt-12">
            <Reveal>
              <Button href="/services" variant="primary">
                Explore Services
              </Button>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
