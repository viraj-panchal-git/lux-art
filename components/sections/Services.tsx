"use client";

import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import type { ServiceItem } from "@/lib/types";

export function Services({
  services,
  showCta = true,
}: {
  services: ServiceItem[];
  showCta?: boolean;
}) {
  const groups = [
    {
      title: "Residential",
      items: services.filter((s) => s.category === "Residential").slice(0, 6),
    },
    {
      title: "Commercial",
      items: services.filter((s) => s.category === "Commercial").slice(0, 4),
    },
  ];

  return (
    <section id="services" className="section-pad bg-layer">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Our Expertise</p>
          <h2 className="luxury-heading mt-4 max-w-2xl text-4xl text-foreground md:text-6xl">
            Spaces shaped around how you live and work.
          </h2>
        </FadeIn>
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {groups.map((group, groupIndex) => (
            <FadeIn key={group.title} delay={0.1 + groupIndex * 0.08}>
              <p className="luxury-eyebrow text-muted">{group.title}</p>
              <div className="mt-5 border-t border-border">
                {group.items.map((service, index) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-center justify-between border-b border-border py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="luxury-eyebrow text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="luxury-heading text-2xl text-foreground md:text-3xl">
                        {service.name}
                      </span>
                    </span>
                    <span className="text-champagne transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
        {showCta && (
          <FadeIn delay={0.25}>
            <div className="mt-10">
              <LinkButton href="/services" variant="secondary">
                Explore all services
              </LinkButton>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
