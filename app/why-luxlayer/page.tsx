import { createMetadata } from "@/lib/seo";
import { WHY_POINTS, IMAGES } from "@/lib/data";
import { PageHero } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { CardGrid, Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "Why LuxLayer",
  description: "The standard behind LuxLayer luxury turnkey interiors.",
  path: "/why-luxlayer",
  image: IMAGES.philosophy,
});

export default function Page() {
  return (
    <SimplePageShell showFaqs>
      <PageHero
        eyebrow="The LuxLayer difference"
        title="Beautiful is only the beginning."
        subtitle="A premium interior must perform as confidently as it presents."
        image={IMAGES.philosophy}
        imageAlt="Refined interior"
      />
      <Section eyebrow="Our promise" title="One clear standard, from idea to aftercare.">
        <CardGrid items={WHY_POINTS.map((x) => ({ title: x.title, body: x.body }))} />
      </Section>
    </SimplePageShell>
  );
}
