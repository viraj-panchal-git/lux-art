import { createMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/data";
import { PageHero } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { CardGrid, Section } from "@/components/layout/MarketingBlocks";
import { getMaterials } from "@/lib/content";

export const metadata = createMetadata({
  title: "Materials",
  description: "The branded material partners behind LuxLayer interiors.",
  path: "/materials",
  image: IMAGES.material,
});

export default async function Page() {
  const materials = await getMaterials();
  return (
    <SimplePageShell>
      <PageHero
        eyebrow="Specified for life"
        title="Materials that earn their place."
        subtitle="We choose every surface and system for how it looks, feels, and lasts."
        image={IMAGES.material}
        imageAlt="Material details"
      />
      <Section eyebrow="Our library" title="Performance beneath the finish.">
        <CardGrid
          items={materials.map((x) => ({
            title: x.brand,
            body: `${x.description} ${x.whyWeUse}`,
            meta: x.category,
          }))}
        />
      </Section>
    </SimplePageShell>
  );
}
