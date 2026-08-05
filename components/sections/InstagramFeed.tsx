"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";

const feedImages = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=85",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900&q=85",
];

export function InstagramFeed() {
  return (
    <section className="section-pad bg-surface">
      <div className="page-gutter mx-auto max-w-[1600px]">
        <FadeIn><p className="luxury-eyebrow text-champagne">Studio Notes</p><div className="flex flex-wrap items-end justify-between gap-4"><h2 className="luxury-heading mt-4 text-4xl text-foreground md:text-6xl">Follow the texture.</h2><a href="https://instagram.com" target="_blank" rel="noreferrer" className="luxury-eyebrow text-muted hover:text-champagne">@luxlayerinteriors ↗</a></div></FadeIn>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {feedImages.map((src, index) => <FadeIn key={src} delay={index * 0.04}><div className="relative aspect-square overflow-hidden"><Image src={src} alt="LuxLayer interior inspiration" fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div></FadeIn>)}
        </div>
      </div>
    </section>
  );
}
