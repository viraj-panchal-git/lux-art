import { createMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/data";
import { PageHero } from "@/components/layout/PageChrome";
import { SimplePageShell } from "@/components/layout/SimplePageShell";
import { CardGrid, Section } from "@/components/layout/MarketingBlocks";
import { getServices } from "@/lib/content";

export const metadata = createMetadata({
  title: "Interior Design Services",
  description: "Residential and commercial turnkey interiors by LuxLayer.",
  path: "/services",
  image: IMAGES.hero,
});

export default async function Page() {
  const services = await getServices();
  const residential = services.filter((x) => x.category === "Residential");
  const commercial = services.filter((x) => x.category === "Commercial");
  const cards = (items: typeof services) =>
    items.map((x) => ({
      title: x.name,
      body: x.description,
      href: `/services/${x.slug}`,
    }));

  return (
    <SimplePageShell showFaqs>
      <PageHero
        eyebrow="Turnkey interiors"
        title="Spaces with purpose, beautifully delivered."
        subtitle="Residential and commercial interiors, governed by one accountable studio."
        image={IMAGES.hero}
        imageAlt="LuxLayer interior"
      />
      <Section eyebrow="Homes" title="Residential interiors">
        <div id="residential">
          <CardGrid items={cards(residential)} />
        </div>
      </Section>
      <Section eyebrow="Business" title="Commercial interiors">
        <div id="commercial">
          <CardGrid items={cards(commercial)} />
        </div>
      </Section>
    </SimplePageShell>
  );
}
