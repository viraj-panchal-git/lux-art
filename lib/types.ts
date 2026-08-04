export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectTestimonial {
  quote: string;
  attribution: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  story: string;
  materials: string[];
  gallery: ProjectImage[];
  beforeAfter?: {
    before: string;
    after: string;
    beforeAlt: string;
    afterAlt: string;
  };
  testimonial?: ProjectTestimonial;
  relatedIds: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export interface ProjectTypeGroup {
  label: string;
  options: string[];
}
