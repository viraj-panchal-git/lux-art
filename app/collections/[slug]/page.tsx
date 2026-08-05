import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getCollectionBySlug, getCollections } from "@/lib/content";
import {
  PageHero,
  FeatureList,
  GalleryGrid,
  PageEnquiry,
} from "@/components/layout/PageChrome";
import { Section } from "@/components/layout/MarketingBlocks";
import { Footer } from "@/components/sections/Footer";
import { Faq } from "@/components/sections/Faq";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = await getCollectionBySlug(slug);
  return x
    ? createMetadata({
        title: `${x.name} Collection`,
        description: x.tagline,
        path: `/collections/${x.slug}`,
        image: x.gallery[0]?.src,
      })
    : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = await getCollectionBySlug(slug);
  if (!x) notFound();

  return (
    <>
      <PageHero
        eyebrow="LuxLayer collection"
        title={x.name}
        subtitle={x.tagline}
        image={x.gallery[0]?.src || "/images/hero.jpg"}
        imageAlt={x.gallery[0]?.alt || x.name}
      />
      <Section eyebrow="The story" title="A collection with character.">
        <p>{x.story}</p>
        <p className="mt-4 text-muted">{x.lifestyle}</p>
        <FeatureList features={x.features} />
      </Section>
      <Section eyebrow="Standards" title="What this collection includes.">
        <p>
          <strong>Materials:</strong> {x.materialStandard}
        </p>
        <p className="mt-3">
          <strong>Warranty:</strong> {x.warranty}
        </p>
        <p className="mt-3">
          <strong>Best for:</strong> {x.recommendedProperty}
        </p>
        <p className="mt-3">
          <strong>Upgrade path:</strong> {x.upgradePath}
        </p>
        <GalleryGrid images={x.gallery} />
      </Section>
      {x.faqs.length > 0 && <Faq faqs={x.faqs} />}
      <PageEnquiry defaults={{ preferredCollection: x.name }} />
      <Footer />
    </>
  );
}
