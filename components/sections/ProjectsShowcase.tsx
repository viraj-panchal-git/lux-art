"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ImageReveal } from "@/components/animations/MaskReveal";
import { Reveal } from "@/components/animations/Reveal";
import { LUXURY_EASE, viewportConfig } from "@/components/animations/motion-variants";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/types";

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewportConfig}
      transition={{ duration: 0.9, ease: LUXURY_EASE }}
      className="group relative min-h-[78svh] md:min-h-[85svh]"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block h-[78svh] w-full overflow-hidden md:h-[85svh]"
        data-cursor="hover"
        aria-label={`${project.title}, ${project.location}`}
      >
        <ImageReveal className="absolute inset-0 h-full w-full" delay={index === 0 ? 0 : 0.05}>
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fill
            loading="lazy"
            className="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            sizes="100vw"
            quality={88}
          />
        </ImageReveal>

        <div className="absolute inset-0 bg-background/25 transition-colors duration-700 group-hover:bg-background/35" />

        <div className="absolute inset-x-0 bottom-0 page-gutter pb-8 md:pb-12">
          <div className="mx-auto flex w-full flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="luxury-eyebrow text-secondary">
                {project.location}
                <span className="mx-3 text-muted">·</span>
                {project.category}
              </p>
              <h3 className="luxury-heading mt-3 text-3xl text-foreground md:text-4xl lg:text-5xl">
                {project.title}
              </h3>
            </div>
            <p className="luxury-eyebrow text-muted transition-colors duration-500 group-hover:text-champagne">
              View Project
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectsShowcase({
  limit,
  showHeader = true,
}: {
  limit?: number;
  showHeader?: boolean;
}) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <section id="projects" aria-label="Projects" className="bg-portfolio">
      {showHeader && (
        <header className="section-pad pb-8 md:pb-10">
          <div className="page-gutter mx-auto w-full">
            <Reveal>
              <p className="luxury-eyebrow text-muted">Selected Work</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="luxury-heading mt-4 max-w-3xl text-3xl text-foreground md:text-4xl lg:text-5xl">
                Projects presented
                <br />
                as an exhibition.
              </h2>
            </Reveal>
          </div>
        </header>
      )}

      <div>
        {items.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} />
        ))}
      </div>

      {limit && limit < PROJECTS.length && (
        <div className="section-pad flex justify-center pt-10 md:pt-12">
          <Reveal>
            <Button href="/projects" variant="primary">
              View All Projects
            </Button>
          </Reveal>
        </div>
      )}
    </section>
  );
}
