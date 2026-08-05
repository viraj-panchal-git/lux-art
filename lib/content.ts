import { prisma } from "@/lib/prisma";
import {
  BLOG_POSTS,
  COLLECTIONS,
  FAQS,
  MATERIALS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "@/lib/data";
import type {
  BlogPostItem,
  CollectionItem,
  FaqItem,
  GalleryImage,
  MaterialItem,
  Project,
  ProjectCategory,
  ServiceItem,
  TestimonialItem,
} from "@/lib/types";

function safeJson<T>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function mapProject(row: {
  slug: string;
  title: string;
  location: string;
  category: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
  story: string;
  materials: string;
  gallery: string;
  beforeAfter: string | null;
  videoUrl: string | null;
  testimonial: string | null;
  relatedIds: string | null;
  featured: boolean;
}): Project {
  return {
    id: row.slug,
    slug: row.slug,
    title: row.title,
    location: row.location,
    category: row.category as ProjectCategory,
    year: row.year,
    description: row.description,
    image: row.image,
    imageAlt: row.imageAlt,
    story: row.story,
    materials: safeJson<string[]>(row.materials, []),
    gallery: safeJson<GalleryImage[]>(row.gallery, []),
    beforeAfter: safeJson(row.beforeAfter, undefined),
    videoUrl: row.videoUrl || undefined,
    testimonial: safeJson(row.testimonial, undefined),
    relatedIds: safeJson<string[]>(row.relatedIds, []),
    featured: row.featured,
  };
}

export async function getProjects(): Promise<Project[]> {
  try {
    const rows = await prisma.project.findMany({
      where: { published: true },
      orderBy: { updatedAt: "desc" },
    });
    if (rows.length) return rows.map(mapProject);
  } catch (error) {
    console.error("[content] projects", error);
  }
  return PROJECTS;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  try {
    const row = await prisma.project.findFirst({
      where: { slug, published: true },
    });
    if (row) return mapProject(row);
  } catch (error) {
    console.error("[content] project", error);
  }
  return PROJECTS.find((p) => p.slug === slug);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getProjects();
  const featured = all.filter((p) => p.featured);
  return featured.length ? featured : all.slice(0, 4);
}

export async function getCollections(): Promise<CollectionItem[]> {
  try {
    const rows = await prisma.collection.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    if (rows.length) {
      return rows.map((row) => ({
        slug: row.slug,
        name: row.name,
        tagline: row.tagline,
        story: row.story,
        lifestyle: row.lifestyle,
        features: safeJson<string[]>(row.features, []),
        materialStandard: row.materialStandard,
        warranty: row.warranty,
        recommendedProperty: row.recommendedProperty,
        upgradePath: row.upgradePath,
        gallery: safeJson<GalleryImage[]>(row.gallery, []),
        faqs: safeJson<{ question: string; answer: string }[]>(row.faqs, []),
      }));
    }
  } catch (error) {
    console.error("[content] collections", error);
  }
  return COLLECTIONS;
}

export async function getCollectionBySlug(slug: string) {
  const all = await getCollections();
  return all.find((c) => c.slug === slug);
}

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const rows = await prisma.service.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    if (rows.length) {
      return rows.map((row) => ({
        slug: row.slug,
        name: row.name,
        category: row.category as "Residential" | "Commercial",
        tagline: row.tagline,
        description: row.description,
        heroImage: row.heroImage,
        features: safeJson<string[]>(row.features, []),
        gallery: safeJson<GalleryImage[]>(row.gallery, []),
        collectionSlug: row.collectionSlug || "essential",
        faqs: safeJson<{ question: string; answer: string }[]>(row.faqs, []),
      }));
    }
  } catch (error) {
    console.error("[content] services", error);
  }
  return SERVICES;
}

export async function getServiceBySlug(slug: string) {
  const all = await getServices();
  return all.find((s) => s.slug === slug);
}

export async function getMaterials(): Promise<MaterialItem[]> {
  try {
    const rows = await prisma.material.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    if (rows.length) {
      return rows.map((row) => ({
        slug: row.slug,
        brand: row.brand,
        category: row.category,
        description: row.description,
        whyWeUse: row.whyWeUse,
        image: row.image || undefined,
      }));
    }
  } catch (error) {
    console.error("[content] materials", error);
  }
  return MATERIALS;
}

export async function getFaqs(): Promise<FaqItem[]> {
  try {
    const rows = await prisma.faq.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
    if (rows.length) {
      return rows.map((row) => ({
        question: row.question,
        answer: row.answer,
        category: row.category,
      }));
    }
  } catch (error) {
    console.error("[content] faqs", error);
  }
  return FAQS;
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    const rows = await prisma.testimonial.findMany({
      where: { featured: true },
      orderBy: { order: "asc" },
    });
    if (rows.length) {
      return rows.map((row) => ({
        quote: row.quote,
        attribution: row.attribution,
        location: row.location || undefined,
        rating: row.rating,
      }));
    }
  } catch (error) {
    console.error("[content] testimonials", error);
  }
  return TESTIMONIALS;
}

export async function getBlogPosts(): Promise<BlogPostItem[]> {
  try {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    });
    if (rows.length) {
      return rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        content: row.content,
        coverImage: row.coverImage,
        category: row.category,
        publishedAt: row.publishedAt.toISOString().slice(0, 10),
      }));
    }
  } catch (error) {
    console.error("[content] blog", error);
  }
  return BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string) {
  try {
    const row = await prisma.blogPost.findFirst({
      where: { slug, published: true },
    });
    if (row) {
      return {
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        content: row.content,
        coverImage: row.coverImage,
        category: row.category,
        publishedAt: row.publishedAt.toISOString().slice(0, 10),
      } satisfies BlogPostItem;
    }
  } catch (error) {
    console.error("[content] blog post", error);
  }
  return BLOG_POSTS.find((p) => p.slug === slug);
}
