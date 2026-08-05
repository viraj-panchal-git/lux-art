"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { LinkButton } from "@/components/ui/LinkButton";
import type { GalleryImage } from "@/lib/types";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/25" />
      </div>
      <div className="page-gutter relative z-10 mx-auto w-full max-w-[1600px] pb-14 pt-32 md:pb-20">
        <p className="luxury-eyebrow text-champagne">{eyebrow}</p>
        <h1 className="luxury-heading mt-4 max-w-4xl text-4xl text-ivory md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="luxury-body mt-5 max-w-2xl text-base text-stone md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {features.map((f) => (
        <li key={f} className="border-t border-border pt-4 text-sm text-muted">
          <span className="text-champagne">—</span> {f}
        </li>
      ))}
    </ul>
  );
}

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      {images.map((img) => (
        <div key={img.src + img.alt} className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}

export function PageEnquiry({
  title = "Begin your consultation",
  defaults,
}: {
  title?: string;
  defaults?: Record<string, string>;
}) {
  return (
    <section className="section-pad bg-layer">
      <div className="page-gutter mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Enquire</p>
          <h2 className="luxury-heading mt-4 text-4xl md:text-5xl">{title}</h2>
          <p className="luxury-body mt-4 max-w-md text-muted">
            Share a few details. We respond within one business day — with clarity,
            not a catalogue of prices.
          </p>
          <div className="mt-8">
            <LinkButton href="tel:+919714646592" variant="ghost">
              Or call +91 9714646592
            </LinkButton>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <EnquiryForm defaults={defaults} />
        </FadeIn>
      </div>
    </section>
  );
}
