"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import { BRAND_NAME } from "@/lib/constants";
import { IMAGES } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal">
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={IMAGES.hero}
            alt="LuxLayer Interiors luxury living space"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/20" />
      </div>

      <div className="page-gutter relative z-10 mx-auto w-full max-w-[1600px] pb-16 pt-32 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="luxury-eyebrow text-champagne"
        >
          {BRAND_NAME}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="luxury-heading mt-5 max-w-4xl text-5xl text-ivory md:text-7xl lg:text-8xl"
        >
          Interiors composed for a life well lived.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="luxury-body mt-6 max-w-xl text-base text-stone md:text-lg"
        >
          Start in our 3D Space Planner — then LuxLayer executes with quiet
          precision from Ahmedabad across India.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <LinkButton
            href="/planner"
            variant="brass"
            className="border-champagne bg-champagne text-charcoal hover:bg-ivory"
          >
            Design in 3D Planner
          </LinkButton>
          <LinkButton
            href="/contact"
            variant="secondary"
            className="border-ivory/40 text-ivory hover:border-champagne hover:text-champagne"
          >
            Book Free Consultation
          </LinkButton>
        </motion.div>
      </div>
    </section>
  );
}
