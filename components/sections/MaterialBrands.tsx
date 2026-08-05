"use client";

import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import type { MaterialItem } from "@/lib/types";

export function MaterialBrands({ materials }: { materials: MaterialItem[] }) {
  return (
    <section className="section-pad bg-layer">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Material Partners</p>
          <h2 className="luxury-heading mt-4 max-w-2xl text-4xl text-foreground md:text-6xl">
            Built with brands we trust.
          </h2>
          <p className="luxury-body mt-5 max-w-xl text-muted">
            Lasting interiors begin beneath the surface, with specifications that
            perform every day.
          </p>
        </FadeIn>
        <div className="mt-12 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-5">
          {materials.map((material, index) => (
            <FadeIn key={material.slug} delay={index * 0.03}>
              <Link
                href="/materials"
                className="group block border-b border-r border-border p-6 transition-colors hover:bg-surface"
              >
                <p className="luxury-heading text-2xl text-foreground">
                  {material.brand}
                </p>
                <p className="luxury-eyebrow mt-3 text-muted">{material.category}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
