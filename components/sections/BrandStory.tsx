"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import { CREATIVE_DIRECTOR, OFFICE } from "@/lib/constants";
import { IMAGES } from "@/lib/data";

export function BrandStory() {
  return (
    <section className="section-pad bg-background">
      <div className="page-gutter mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <FadeIn>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={IMAGES.about}
              alt="LuxLayer Interiors crafted living space"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="luxury-eyebrow text-champagne">Brand Story</p>
          <h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-5xl lg:text-6xl">
            Crafted in Ahmedabad.
            <br />
            Trusted across India.
          </h2>
          <p className="luxury-body mt-6 max-w-lg text-muted">
            LuxLayer Interiors was founded on a simple conviction: luxury is not
            excess — it is accountability. Under {CREATIVE_DIRECTOR.name}, we design
            and execute turnkey interiors where materials, light, and craftsmanship
            speak quietly and last.
          </p>
          <p className="luxury-body mt-4 max-w-lg text-muted">
            From residences to corporate environments, every project is governed by
            branded materials, written warranty, and a dedicated project manager.
            Based in {OFFICE.city}. Delivered {OFFICE.serving.toLowerCase()}.
          </p>
          <div className="mt-8">
            <LinkButton href="/about" variant="secondary">
              Discover Our Studio
            </LinkButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
