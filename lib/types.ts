export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Corporate"
  | "Villa"
  | "Apartment"
  | "Office"
  | "Hotel"
  | "Restaurant"
  | "Showroom";

export interface ProjectTypeGroup {
  label: string;
  options: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  requirement?: string;
  story: string;
  materials: string[];
  gallery: GalleryImage[];
  beforeAfter?: {
    before: string;
    after: string;
    beforeAlt: string;
    afterAlt: string;
  };
  videoUrl?: string;
  testimonial?: { quote: string; attribution: string };
  relatedIds: string[];
  featured?: boolean;
  timeline?: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  category: "Residential" | "Commercial";
  tagline: string;
  description: string;
  heroImage: string;
  features: string[];
  gallery: GalleryImage[];
  collectionSlug: string;
  faqs: { question: string; answer: string }[];
}

export interface CollectionItem {
  slug: string;
  name: string;
  tagline: string;
  story: string;
  lifestyle: string;
  features: string[];
  materialStandard: string;
  warranty: string;
  recommendedProperty: string;
  upgradePath: string;
  gallery: GalleryImage[];
  faqs: { question: string; answer: string }[];
}

export interface MaterialItem {
  slug: string;
  brand: string;
  category: string;
  description: string;
  whyWeUse: string;
  image?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  attribution: string;
  location?: string;
  rating?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface BlogPostItem {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  publishedAt: string;
}
