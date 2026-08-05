import { createMetadata } from "@/lib/seo";
import { QUALITY_CHECKS, IMAGES } from "@/lib/data";
import { PageHero, FeatureList } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "Warranty & Aftercare",
  description: "Written workmanship warranty and considered after-sales support.",
  path: "/warranty",
  image: IMAGES.material,
});

export default function Page() {
  return (
    <SimplePageShell showFaqs>
      <PageHero
        eyebrow="A relationship beyond handover"
        title="Quality that comes with a record."
        subtitle="Every execution is documented, checked, and supported after you move in."
        image={IMAGES.material}
        imageAlt="Luxury material"
      />
      <Section eyebrow="Digital warranty" title="Clarity, stored with your project.">
        <p>
          Your handover includes written workmanship coverage and a digital
          warranty record. Material warranties follow manufacturer terms; our team
          helps trace specifications and coordinate genuine claims.
        </p>
        <FeatureList features={QUALITY_CHECKS} />
      </Section>
    </SimplePageShell>
  );
}
