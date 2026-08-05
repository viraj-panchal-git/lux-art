import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getProjectBySlug, getProjects } from "@/lib/content";
import {
  PageHero,
  GalleryGrid,
  PageEnquiry,
} from "@/components/layout/PageChrome";
import { Section } from "@/components/layout/MarketingBlocks";
import { Footer } from "@/components/sections/Footer";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = await getProjectBySlug(slug);
  return x
    ? createMetadata({
        title: x.title,
        description: x.description,
        path: `/portfolio/${x.slug}`,
        image: x.image,
      })
    : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = await getProjectBySlug(slug);
  if (!x) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${x.category} · ${x.location}`}
        title={x.title}
        subtitle={x.description}
        image={x.image}
        imageAlt={x.imageAlt}
      />
      {x.requirement && (
        <Section eyebrow="The brief" title="What the client needed.">
          <p>{x.requirement}</p>
        </Section>
      )}
      <Section eyebrow="Case study" title="The LuxLayer response.">
        <p>{x.story}</p>
        {x.timeline && (
          <p className="mt-5">
            <strong>Timeline:</strong> {x.timeline}
          </p>
        )}
        <p className="mt-5">
          <strong>Materials:</strong> {x.materials.join(" · ")}
        </p>
        <GalleryGrid images={x.gallery} />
      </Section>
      {x.beforeAfter && (
        <Section eyebrow="Transformation" title="Before and after.">
          <GalleryGrid
            images={[
              { src: x.beforeAfter.before, alt: x.beforeAfter.beforeAlt },
              { src: x.beforeAfter.after, alt: x.beforeAfter.afterAlt },
            ]}
          />
        </Section>
      )}
      {x.testimonial && (
        <Section eyebrow="Client words" title="A finished space, felt.">
          <blockquote className="text-2xl italic">
            “{x.testimonial.quote}”
          </blockquote>
          <p className="mt-4">— {x.testimonial.attribution}</p>
        </Section>
      )}
      <PageEnquiry
        defaults={{
          projectType: x.category,
          message: `I am inspired by ${x.title}`,
        }}
      />
      <Footer />
    </>
  );
}
