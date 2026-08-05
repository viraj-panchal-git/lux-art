"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import { IMAGES } from "@/lib/data";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-foreground py-24 md:py-36">
      <Image src={IMAGES.philosophy} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-foreground/65" />
      <FadeIn className="page-gutter mx-auto max-w-[1600px] text-center">
        <p className="luxury-eyebrow text-champagne">Begin Your Project</p>
        <h2 className="luxury-heading mx-auto mt-5 max-w-4xl text-5xl text-background md:text-7xl">Let&apos;s make room for what matters.</h2>
        <p className="luxury-body mx-auto mt-6 max-w-xl text-background/75">Share your plans, your property, and the way you want life to feel. Our studio will take it from there.</p>
        <div className="mt-10 flex justify-center gap-4"><LinkButton href="/contact" variant="brass" className="border-champagne bg-champagne text-foreground hover:bg-background">Book a consultation</LinkButton><LinkButton href="/contact" variant="secondary" className="border-background/50 text-background hover:border-champagne hover:text-champagne">Make an enquiry</LinkButton></div>
      </FadeIn>
    </section>
  );
}
