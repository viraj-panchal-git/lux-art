import { createMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/data";
import { PageHero } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "About LuxLayer",
  description: "Ahmedabad-rooted luxury interior design under Trupal Panchal.",
  path: "/about",
  image: IMAGES.about,
});

export default function Page() {
  return (
    <SimplePageShell>
      <PageHero
        eyebrow="LuxLayer Interiors"
        title="About LuxLayer"
        subtitle="Ahmedabad-rooted luxury interior design under Trupal Panchal."
        image={IMAGES.about}
        imageAlt="LuxLayer interior"
      />
      <Section eyebrow="Our perspective" title="Designed with lasting intent.">
        <p>
          LuxLayer began in Ahmedabad with a simple conviction: a home should
          carry its owners&apos; lives, not a designer&apos;s signature. We pair a
          calm, editorial eye with exacting turnkey execution for residences and
          commercial spaces across India.
        </p>
        <p className="mt-4">
          Director Trupal Panchal guides every project with a deliberate
          approach: listen deeply, specify honestly, and let material,
          proportion, and light do the talking.
        </p>
      </Section>
    </SimplePageShell>
  );
}
