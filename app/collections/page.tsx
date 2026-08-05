import { createMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/data";
import { PageHero } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { CardGrid, Section } from "@/components/layout/MarketingBlocks";
import { getCollections } from "@/lib/content";

export const metadata = createMetadata({
  title: "Collections",
  description:
    "Five calibrated LuxLayer interior collections, from Essential to Bespoke.",
  path: "/collections",
  image: IMAGES.hero,
});

export default async function Page() {
  const collections = await getCollections();
  return (
    <SimplePageShell showFaqs>
      <PageHero
        eyebrow="A language for every ambition"
        title="Collections without compromise."
        subtitle="Choose a level of craft, customization, and material depth — not a fixed price."
        image={IMAGES.hero}
        imageAlt="Luxury interior"
      />
      <Section eyebrow="The collection house" title="Find your expression.">
        <CardGrid
          items={collections.map((x) => ({
            title: x.name,
            body: x.tagline,
            href: `/collections/${x.slug}`,
          }))}
        />
      </Section>
    </SimplePageShell>
  );
}
