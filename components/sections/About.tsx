"use client";

import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/MaskReveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { CREATIVE_DIRECTOR } from "@/lib/constants";
import { IMAGES, PHILOSOPHY } from "@/lib/data";

export function About({ compact = false }: { compact?: boolean }) {
  return (
    <section id="about" aria-label="About" className="section-pad bg-section">
      <div className="page-gutter mx-auto w-full">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="luxury-eyebrow text-muted">Studio</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="luxury-heading mt-4 text-3xl text-foreground md:text-4xl lg:text-5xl">
                Quiet luxury,
                <br />
                composed with care.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="luxury-body mt-5 max-w-md text-sm text-secondary md:text-base">
                Lux Layer is an interior design and bespoke furniture studio for clients
                who value restraint over spectacle. We compose spaces the way a craftsman
                builds a joint — patiently, precisely, and without waste.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-7">
                <p className="luxury-heading text-xl text-foreground">{CREATIVE_DIRECTOR.name}</p>
                <p className="luxury-eyebrow mt-2 text-muted">{CREATIVE_DIRECTOR.title}</p>
              </div>
            </Reveal>
            {compact && (
              <Reveal delay={0.2}>
                <div className="mt-8">
                  <Button href="/about" variant="ghost">
                    Our Story
                  </Button>
                </div>
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-7">
            <ImageReveal className="aspect-[4/5] w-full md:aspect-[5/4]">
              <SafeImage
                src={IMAGES.about}
                alt="Editorial interior with warm wood and natural light"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                quality={88}
              />
            </ImageReveal>
          </div>
        </div>

        {!compact && (
          <>
            <div className="mt-14 grid grid-cols-1 gap-px bg-border md:mt-16 md:grid-cols-2">
              <ImageReveal className="aspect-[4/3] bg-section">
                <SafeImage
                  src={IMAGES.sketch}
                  alt="Architectural sketch and design process"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={85}
                />
              </ImageReveal>
              <ImageReveal className="aspect-[4/3] bg-section" delay={0.1}>
                <SafeImage
                  src={IMAGES.material}
                  alt="Material samples and tactile finishes"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={85}
                />
              </ImageReveal>
            </div>

            <div className="mt-14 md:mt-16">
              <Reveal>
                <p className="luxury-eyebrow text-muted">Philosophy</p>
              </Reveal>
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
                {PHILOSOPHY.map((item, index) => (
                  <Reveal key={item.title} delay={Math.min(index * 0.08, 0.2)}>
                    <h3 className="luxury-heading text-xl text-foreground md:text-2xl">
                      {item.title}
                    </h3>
                    <p className="luxury-body mt-3 text-sm text-secondary md:text-base">
                      {item.text}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="mt-14 flex flex-wrap gap-12 border-t border-border pt-10 md:mt-16 md:gap-16">
              <Reveal>
                <p className="luxury-heading text-4xl text-foreground md:text-5xl">15+</p>
                <p className="luxury-eyebrow mt-2 text-muted">Years</p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="luxury-heading text-4xl text-foreground md:text-5xl">120+</p>
                <p className="luxury-eyebrow mt-2 text-muted">Projects</p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="luxury-heading text-4xl text-foreground md:text-5xl">12+</p>
                <p className="luxury-eyebrow mt-2 text-muted">Cities</p>
              </Reveal>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
