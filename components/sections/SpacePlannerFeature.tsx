"use client";

import { motion } from "framer-motion";
import { Layers3, MessageCircle, PenLine } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";

const HIGHLIGHTS = [
  {
    icon: PenLine,
    title: "Draw your rooms",
    body: "Split the plan with walls — Open, 1 BHK, or 2 BHK — then place doors and windows.",
  },
  {
    icon: Layers3,
    title: "Furnish in 3D",
    body: "Living, dining, bedroom, kitchen, and bath pieces arranged where you click.",
  },
  {
    icon: MessageCircle,
    title: "Share with the studio",
    body: "Send your live 3D view to LuxLayer on WhatsApp for a consultation.",
  },
] as const;

const DEMO_ROOMS = [
  { label: "Living", style: "left-[8%] top-[12%] h-[52%] w-[48%]" },
  { label: "Kitchen", style: "right-[8%] top-[12%] h-[28%] w-[32%]" },
  { label: "Bedroom", style: "right-[8%] bottom-[12%] h-[40%] w-[32%]" },
  { label: "Bath", style: "left-[8%] bottom-[12%] h-[24%] w-[22%]" },
] as const;

const DEMO_PIECES = [
  { label: "Sofa", style: "left-[14%] top-[28%] h-[10%] w-[28%]" },
  { label: "Table", style: "left-[22%] top-[44%] h-[8%] w-[14%]" },
  { label: "Bed", style: "right-[14%] bottom-[22%] h-[16%] w-[20%]" },
  { label: "Island", style: "right-[14%] top-[20%] h-[8%] w-[18%]" },
] as const;

function DemoPlan() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-ivory/15 bg-[#1a1916]">
      {/* Floor */}
      <div
        className="absolute inset-3 rounded-sm"
        style={{
          background:
            "linear-gradient(180deg, #cbb69c 0%, #bda789 45%, #c2ad91 100%)",
        }}
      />

      {/* Room zones */}
      {DEMO_ROOMS.map((room, i) => (
        <motion.div
          key={room.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
          className={`absolute border border-ivory/25 bg-charcoal/25 ${room.style}`}
        >
          <span className="absolute top-2 left-2 text-[10px] uppercase tracking-[0.18em] text-ivory/70">
            {room.label}
          </span>
        </motion.div>
      ))}

      {/* Furniture footprints */}
      {DEMO_PIECES.map((piece, i) => (
        <motion.div
          key={piece.label}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.35 + i * 0.1,
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute rounded-[2px] bg-champagne/85 shadow-sm ${piece.style}`}
          title={piece.label}
        />
      ))}

      {/* Soft wall lines */}
      <div className="pointer-events-none absolute inset-3 border-[3px] border-[#e8e0d4]/90" />
      <div className="pointer-events-none absolute top-[12%] bottom-[12%] left-[56%] w-[3px] bg-[#e8e0d4]/90" />
      <div className="pointer-events-none absolute top-[40%] right-[8%] left-[56%] h-[3px] bg-[#e8e0d4]/90" />
      <div className="pointer-events-none absolute bottom-[36%] left-[8%] h-[3px] w-[22%] bg-[#e8e0d4]/90" />

      <div className="absolute right-4 bottom-4 rounded-sm bg-charcoal/80 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-champagne backdrop-blur-sm">
        Demo 1 BHK
      </div>
    </div>
  );
}

export function SpacePlannerFeature() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 15% 20%, rgba(212,175,55,0.18), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 80%, rgba(245,240,230,0.08), transparent 50%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 70% 40%, black, transparent)",
        }}
      />

      <div className="page-gutter relative mx-auto grid max-w-[1600px] gap-10 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <FadeIn>
          <p className="luxury-eyebrow text-champagne">Signature Tool</p>
          <h2 className="luxury-heading mt-4 max-w-xl text-4xl text-ivory md:text-6xl">
            Design your space in 3D — before a single wall is touched.
          </h2>
          <p className="luxury-body mt-6 max-w-lg text-base text-stone md:text-lg">
            Sketch rooms, place furniture where it belongs, and preview the home
            in three dimensions — then send the view to our studio when you are
            ready to build.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <LinkButton
              href="/planner"
              variant="brass"
              className="border-champagne bg-champagne text-charcoal hover:bg-ivory"
            >
              Open 3D Planner
            </LinkButton>
            <LinkButton
              href="/contact"
              variant="secondary"
              className="border-ivory/40 text-ivory hover:border-champagne hover:text-champagne"
            >
              Book a consultation
            </LinkButton>
          </div>

          <ul className="mt-14 grid gap-8 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title}>
                <item.icon className="text-champagne" size={20} />
                <h3 className="luxury-heading mt-3 text-lg text-ivory">
                  {item.title}
                </h3>
                <p className="luxury-body mt-2 text-sm text-stone">{item.body}</p>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="relative">
            <p className="luxury-eyebrow mb-4 text-champagne">Sample layout</p>
            <DemoPlan />
            <p className="luxury-body mt-5 max-w-md text-sm text-stone">
              A typical 1 BHK flow — living and kitchen open to each other, with
              a private bedroom and bath. Open the planner to draw your own plan
              and furnish every room in 3D.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
