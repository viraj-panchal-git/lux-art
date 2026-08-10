import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { SpacePlannerFeature } from "@/components/sections/SpacePlannerFeature";
import { BrandStory } from "@/components/sections/BrandStory";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { WhyLuxLayer } from "@/components/sections/WhyLuxLayer";
import { Collections } from "@/components/sections/Collections";
import { MaterialBrands } from "@/components/sections/MaterialBrands";
import { Process } from "@/components/sections/Process";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Testimonials";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import {
  getCollections,
  getFaqs,
  getFeaturedProjects,
  getMaterials,
  getServices,
  getTestimonials,
} from "@/lib/content";
import { organizationSchema } from "@/lib/seo";

export default async function HomePage() {
  const [services, projects, collections, materials, testimonials, faqs] =
    await Promise.all([
      getServices(),
      getFeaturedProjects(),
      getCollections(),
      getMaterials(),
      getTestimonials(),
      getFaqs(),
    ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <Hero />
      <TrustStrip />
      <SpacePlannerFeature />
      <BrandStory />
      <Stats />
      <Services services={services} />
      <ProjectsShowcase projects={projects} />
      <WhyLuxLayer />
      <Collections collections={collections} />
      <MaterialBrands materials={materials} />
      <Process />
      <BeforeAfter />
      <Testimonials testimonials={testimonials} />
      <GoogleReviews />
      <InstagramFeed />
      <Faq faqs={faqs} />
      <Contact />
      <FinalCta />
      <Footer />
    </>
  );
}
