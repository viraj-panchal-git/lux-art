"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import type { Project } from "@/lib/types";

export function ProjectsShowcase({
  projects,
  showHeader = true,
}: {
  projects: Project[];
  showHeader?: boolean;
}) {
  const list = projects.slice(0, 4);
  return (
    <section className="section-pad bg-background">
      <div className="page-gutter mx-auto max-w-[1600px]">
        {showHeader && (
          <FadeIn>
            <p className="luxury-eyebrow text-champagne">Selected Work</p>
            <h2 className="luxury-heading mt-4 max-w-2xl text-4xl text-foreground md:text-6xl">
              Interiors with a sense of place.
            </h2>
          </FadeIn>
        )}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {list.map((project, index) => (
            <FadeIn
              key={project.slug}
              delay={0.08 + index * 0.06}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className={`group relative block overflow-hidden ${index === 0 ? "aspect-[16/8]" : "aspect-[4/5]"}`}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="luxury-eyebrow text-champagne">
                    {project.category} · {project.location}
                  </p>
                  <h3 className="luxury-heading mt-2 text-3xl text-background md:text-4xl">
                    {project.title}
                  </h3>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div className="mt-10">
            <LinkButton href="/portfolio" variant="secondary">
              View all projects
            </LinkButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
