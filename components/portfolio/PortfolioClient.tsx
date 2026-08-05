"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";

export function PortfolioClient({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const [active, setActive] = useState("All");
  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active, projects],
  );

  return (
    <>
      <section className="bg-charcoal px-6 pb-16 pt-36 text-ivory md:px-10 lg:px-14">
        <p className="luxury-eyebrow text-champagne">Selected work</p>
        <h1 className="luxury-heading mt-4 max-w-4xl text-5xl md:text-7xl">
          Spaces with a story.
        </h1>
        <p className="luxury-body mt-5 max-w-2xl text-stone">
          Residences, workplaces, and hospitality destinations — composed in
          Ahmedabad and delivered across India.
        </p>
      </section>

      <section className="section-pad page-gutter mx-auto max-w-[1600px]">
        <div className="mb-12 flex flex-wrap gap-x-6 gap-y-3 border-b border-border pb-6">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`text-[11px] uppercase tracking-[0.22em] transition-colors ${
                active === category
                  ? "text-champagne"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <p className="luxury-eyebrow mt-5 text-champagne">
                {project.category} · {project.location}
              </p>
              <h2 className="luxury-heading mt-2 text-3xl">{project.title}</h2>
              <p className="mt-2 text-sm text-muted">{project.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
