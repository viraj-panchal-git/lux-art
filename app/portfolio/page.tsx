import { Footer } from "@/components/sections/Footer";
import { PageEnquiry } from "@/components/layout/PageChrome";
import { getProjects } from "@/lib/content";
import { PortfolioClient } from "@/components/portfolio/PortfolioClient";
import { createMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/data";

export const metadata = createMetadata({
  title: "Portfolio",
  description: "Selected LuxLayer residential and commercial interior projects.",
  path: "/portfolio",
  image: IMAGES.hero,
});

export default async function PortfolioPage() {
  const projects = await getProjects();
  return (
    <>
      <PortfolioClient projects={projects} />
      <PageEnquiry title="Commission your own chapter" />
      <Footer />
    </>
  );
}
