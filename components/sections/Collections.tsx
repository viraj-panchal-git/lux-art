"use client";

import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import type { CollectionItem } from "@/lib/types";

export function Collections({ collections }: { collections: CollectionItem[] }) {
  return (
    <section className="section-pad bg-background">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Collections</p>
          <h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-6xl">
            A considered starting point.
          </h2>
        </FadeIn>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {collections.map((collection, index) => (
            <FadeIn key={collection.slug} delay={index * 0.06}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group grid gap-4 py-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10"
              >
                <span className="luxury-eyebrow text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="luxury-heading text-3xl text-foreground md:text-4xl">
                    {collection.name}
                  </span>
                  <span className="luxury-body mt-2 block max-w-xl text-muted">
                    {collection.tagline}
                  </span>
                </span>
                <span className="luxury-eyebrow text-champagne transition-transform group-hover:translate-x-1">
                  Discover ↗
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
