import { createMetadata } from "@/lib/seo";
import { PROCESS_STEPS, IMAGES } from "@/lib/data";
import { PageHero } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { CardGrid, Section } from "@/components/layout/MarketingBlocks";

export const metadata = createMetadata({
  title: "Our Process",
  description: "LuxLayer's transparent six-stage turnkey interior process.",
  path: "/process",
  image: IMAGES.process,
});

export default function Page() {
  return (
    <SimplePageShell showFaqs>
      <PageHero
        eyebrow="From brief to belonging"
        title="A process designed to make confidence visible."
        subtitle="Every decision is brought into focus before execution begins."
        image={IMAGES.process}
        imageAlt="Design process"
      />
      <Section eyebrow="Six stages" title="Your project, clearly governed.">
        <CardGrid
          items={PROCESS_STEPS.map((x) => ({
            title: x.title,
            body: x.description,
            meta: x.number,
          }))}
        />
      </Section>
    </SimplePageShell>
  );
}
