import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getServiceBySlug, getServices } from "@/lib/content";
import {
  PageHero,
  FeatureList,
  GalleryGrid,
  PageEnquiry,
} from "@/components/layout/PageChrome";
import { Section } from "@/components/layout/MarketingBlocks";
import { Footer } from "@/components/sections/Footer";
import Link from "next/link";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = await getServiceBySlug(slug);
  return x
    ? createMetadata({
        title: x.name,
        description: x.description,
        path: `/services/${x.slug}`,
        image: x.heroImage,
      })
    : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = await getServiceBySlug(slug);
  if (!x) notFound();

  return (
    <>
      <PageHero
        eyebrow={x.category}
        title={x.name}
        subtitle={x.tagline}
        image={x.heroImage}
        imageAlt={x.name}
      />
      <Section eyebrow="Overview" title={x.tagline}>
        <p>{x.description}</p>
        <FeatureList features={x.features} />
        <GalleryGrid images={x.gallery} />
        <p className="mt-8 text-sm text-muted">
          Recommended collection:{" "}
          <Link
            href={`/collections/${x.collectionSlug}`}
            className="text-champagne hover:underline"
          >
            {x.collectionSlug}
          </Link>
        </p>
      </Section>
      <PageEnquiry
        defaults={{
          propertyType: x.name,
          preferredCollection: x.collectionSlug,
        }}
      />
      <Footer />
    </>
  );
}
