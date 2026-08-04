import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected interior design projects by Lux Layer — presented as an exhibition of timeless spaces across India.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="bg-portfolio pt-28 pb-8 md:pt-32 md:pb-10">
        <div className="page-gutter mx-auto w-full">
          <Reveal>
            <p className="luxury-eyebrow text-muted">Portfolio</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="luxury-heading mt-5 text-4xl text-foreground md:text-6xl lg:text-7xl">
              Our Work
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="luxury-body mt-6 max-w-xl text-sm text-secondary md:text-base">
              Each project occupies the frame like a photograph in a gallery —
              title, place, and category. Nothing more.
            </p>
          </Reveal>
        </div>
      </header>
      <ProjectsShowcase showHeader={false} />
      <Footer />
    </>
  );
}
