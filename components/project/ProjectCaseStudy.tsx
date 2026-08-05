"use client";

import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/MaskReveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { LinkButton } from "@/components/ui/LinkButton";
import type { Project } from "@/lib/types";

export function ProjectCaseStudy({
  project,
  related,
}: {
  project: Project;
  related: Project[];
}) {
  return (
    <article>
      <section className="relative min-h-[78svh] overflow-hidden md:min-h-[85svh]">
        <SafeImage
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          sizes="100vw"
          quality={90}
          className="scale-105"
        />
        <div className="absolute inset-0 bg-background/35" />
        <div className="absolute inset-x-0 bottom-0 page-gutter pb-10 md:pb-14">
          <div className="mx-auto w-full">
            <p className="luxury-eyebrow text-secondary">
              {project.location}
              <span className="mx-3 text-muted">·</span>
              {project.category}
              <span className="mx-3 text-muted">·</span>
              {project.year}
            </p>
            <h1 className="luxury-heading mt-5 text-4xl text-foreground md:text-6xl lg:text-7xl">
              {project.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="section-pad bg-layer">
        <div className="page-gutter mx-auto grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="luxury-eyebrow text-muted">Design Story</p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <p className="luxury-body text-base text-secondary md:text-lg lg:text-xl">
                {project.story}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-section section-pad">
        <div className="page-gutter mx-auto w-full">
          <Reveal>
            <p className="luxury-eyebrow text-muted">Materials</p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {project.materials.map((material, index) => (
              <Reveal key={material} delay={Math.min(index * 0.05, 0.2)}>
                <li className="border-t border-border py-6 text-lg text-foreground md:text-xl">
                  {material}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-portfolio">
        <div className="mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <ImageReveal
                key={`${image.src}-${index}`}
                className={`relative ${
                  index === 0 ? "aspect-[16/10] md:col-span-2" : "aspect-[4/3]"
                }`}
                delay={Math.min(index * 0.05, 0.15)}
              >
                <SafeImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                  quality={88}
                />
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>

      {project.beforeAfter && (
        <section className="section-pad bg-layer">
          <div className="page-gutter mx-auto w-full">
            <Reveal>
              <p className="luxury-eyebrow text-muted">Before & After</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="luxury-heading mt-5 text-3xl text-foreground md:text-5xl">
                Transformation
              </h2>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
              <div>
                <p className="luxury-eyebrow mb-5 text-muted">Before</p>
                <ImageReveal className="relative aspect-[4/3]">
                  <SafeImage
                    src={project.beforeAfter.before}
                    alt={project.beforeAfter.beforeAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={85}
                  />
                </ImageReveal>
              </div>
              <div>
                <p className="luxury-eyebrow mb-5 text-muted">After</p>
                <ImageReveal className="relative aspect-[4/3]" delay={0.1}>
                  <SafeImage
                    src={project.beforeAfter.after}
                    alt={project.beforeAfter.afterAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={85}
                  />
                </ImageReveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {project.testimonial && (
        <section className="section-pad bg-section">
          <div className="page-gutter mx-auto max-w-[900px] text-center">
            <Reveal>
              <p className="luxury-heading text-6xl text-muted/40 md:text-8xl" aria-hidden="true">
                “
              </p>
              <blockquote className="luxury-heading -mt-10 text-2xl text-foreground md:-mt-14 md:text-4xl md:leading-snug">
                {project.testimonial.quote}
              </blockquote>
              <cite className="luxury-eyebrow mt-10 block not-italic text-muted">
                {project.testimonial.attribution}
              </cite>
            </Reveal>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-border section-pad bg-portfolio">
          <div className="page-gutter mx-auto w-full">
            <Reveal>
              <p className="luxury-eyebrow text-muted">Related Projects</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-px md:bg-border">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group block bg-portfolio md:p-0"
                  data-cursor="hover"
                >
                  <ImageReveal className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={85}
                    />
                  </ImageReveal>
                  <div className="pt-5 md:pr-8">
                    <p className="luxury-eyebrow text-muted">{item.location}</p>
                    <h3 className="luxury-heading mt-2 text-2xl text-foreground transition-colors duration-500 group-hover:text-champagne md:text-3xl">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-16">
              <LinkButton href="/portfolio" variant="primary">
                All Portfolio
              </LinkButton>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
