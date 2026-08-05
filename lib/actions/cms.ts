"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");
  return session.user;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function linesToJson(value: string) {
  return JSON.stringify(
    value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  );
}

function galleryFromLines(value: string) {
  const items = value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((src) => ({ src, alt: "Gallery image" }));
  return JSON.stringify(items);
}

function bool(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function str(formData: FormData, key: string, fallback = "") {
  return String(formData.get(key) ?? fallback).trim();
}

function revalidateSite() {
  revalidatePath("/", "layout");
  revalidatePath("/admin");
}

/* ─── Leads ─── */
export async function deleteLead(id: string) {
  await requireAdmin();
  await prisma.lead.delete({ where: { id } });
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

/* ─── Projects ─── */
export async function saveProject(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const title = str(formData, "title");
  const slug = str(formData, "slug") || slugify(title);
  const data = {
    slug,
    title,
    location: str(formData, "location"),
    category: str(formData, "category", "Residential"),
    year: str(formData, "year", String(new Date().getFullYear())),
    description: str(formData, "description"),
    image: str(formData, "image"),
    imageAlt: str(formData, "imageAlt") || title,
    story: str(formData, "story"),
    materials: linesToJson(str(formData, "materials")),
    gallery: galleryFromLines(str(formData, "gallery") || str(formData, "image")),
    beforeAfter: null as string | null,
    videoUrl: str(formData, "videoUrl") || null,
    testimonial: str(formData, "testimonialQuote")
      ? JSON.stringify({
          quote: str(formData, "testimonialQuote"),
          attribution: str(formData, "testimonialAttribution"),
        })
      : null,
    relatedIds: linesToJson(str(formData, "relatedIds")),
    featured: bool(formData, "featured"),
    published: bool(formData, "published"),
  };

  const before = str(formData, "beforeImage");
  const after = str(formData, "afterImage");
  if (before && after) {
    data.beforeAfter = JSON.stringify({
      before,
      after,
      beforeAlt: "Before",
      afterAlt: "After",
    });
  }

  if (id) {
    await prisma.project.update({ where: { id }, data });
  } else {
    await prisma.project.create({ data });
  }

  revalidateSite();
  revalidatePath("/portfolio");
  revalidatePath(`/portfolio/${slug}`);
  revalidatePath("/admin/projects");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/portfolio");
  revalidatePath("/admin/projects");
}

/* ─── Blog ─── */
export async function saveBlogPost(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const title = str(formData, "title");
  const slug = str(formData, "slug") || slugify(title);
  const data = {
    slug,
    title,
    excerpt: str(formData, "excerpt"),
    content: str(formData, "content"),
    coverImage: str(formData, "coverImage"),
    category: str(formData, "category", "Design"),
    published: bool(formData, "published"),
    publishedAt: new Date(str(formData, "publishedAt") || Date.now()),
  };

  if (id) await prisma.blogPost.update({ where: { id }, data });
  else await prisma.blogPost.create({ data });

  revalidateSite();
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
}

export async function deleteBlogPost(id: string) {
  await requireAdmin();
  await prisma.blogPost.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
}

/* ─── Materials ─── */
export async function saveMaterial(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const brand = str(formData, "brand");
  const slug = str(formData, "slug") || slugify(brand);
  const data = {
    slug,
    brand,
    category: str(formData, "category"),
    description: str(formData, "description"),
    whyWeUse: str(formData, "whyWeUse"),
    image: str(formData, "image") || null,
    order: Number(str(formData, "order") || 0),
    published: bool(formData, "published"),
  };

  if (id) await prisma.material.update({ where: { id }, data });
  else await prisma.material.create({ data });

  revalidateSite();
  revalidatePath("/materials");
  revalidatePath("/admin/materials");
}

export async function deleteMaterial(id: string) {
  await requireAdmin();
  await prisma.material.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/materials");
  revalidatePath("/admin/materials");
}

/* ─── Collections ─── */
export async function saveCollection(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const name = str(formData, "name");
  const slug = str(formData, "slug") || slugify(name);
  const data = {
    slug,
    name,
    tagline: str(formData, "tagline"),
    story: str(formData, "story"),
    lifestyle: str(formData, "lifestyle"),
    features: linesToJson(str(formData, "features")),
    materialStandard: str(formData, "materialStandard"),
    warranty: str(formData, "warranty"),
    recommendedProperty: str(formData, "recommendedProperty"),
    upgradePath: str(formData, "upgradePath"),
    gallery: galleryFromLines(str(formData, "gallery")),
    faqs: JSON.stringify(
      str(formData, "faqs")
        .split("\n\n")
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
          const [question, ...rest] = block.split("\n");
          return { question: question?.trim() || "", answer: rest.join(" ").trim() };
        }),
    ),
    order: Number(str(formData, "order") || 0),
    published: bool(formData, "published"),
  };

  if (id) await prisma.collection.update({ where: { id }, data });
  else await prisma.collection.create({ data });

  revalidateSite();
  revalidatePath("/collections");
  revalidatePath(`/collections/${slug}`);
  revalidatePath("/admin/collections");
}

export async function deleteCollection(id: string) {
  await requireAdmin();
  await prisma.collection.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/collections");
  revalidatePath("/admin/collections");
}

/* ─── FAQs ─── */
export async function saveFaq(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const data = {
    question: str(formData, "question"),
    answer: str(formData, "answer"),
    category: str(formData, "category", "general"),
    order: Number(str(formData, "order") || 0),
    published: bool(formData, "published"),
  };

  if (id) await prisma.faq.update({ where: { id }, data });
  else await prisma.faq.create({ data });

  revalidateSite();
  revalidatePath("/admin/faqs");
}

export async function deleteFaq(id: string) {
  await requireAdmin();
  await prisma.faq.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/admin/faqs");
}

/* ─── Testimonials ─── */
export async function saveTestimonial(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const data = {
    quote: str(formData, "quote"),
    attribution: str(formData, "attribution"),
    location: str(formData, "location") || null,
    rating: Number(str(formData, "rating") || 5),
    featured: bool(formData, "featured"),
    order: Number(str(formData, "order") || 0),
  };

  if (id) await prisma.testimonial.update({ where: { id }, data });
  else await prisma.testimonial.create({ data });

  revalidateSite();
  revalidatePath("/admin/testimonials");
}

export async function deleteTestimonial(id: string) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/admin/testimonials");
}

/* ─── Services ─── */
export async function saveService(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const name = str(formData, "name");
  const slug = str(formData, "slug") || slugify(name);
  const data = {
    slug,
    name,
    category: str(formData, "category", "Residential"),
    tagline: str(formData, "tagline"),
    description: str(formData, "description"),
    heroImage: str(formData, "heroImage"),
    features: linesToJson(str(formData, "features")),
    gallery: galleryFromLines(str(formData, "gallery") || str(formData, "heroImage")),
    faqs: JSON.stringify([]),
    collectionSlug: str(formData, "collectionSlug") || null,
    published: bool(formData, "published"),
    order: Number(str(formData, "order") || 0),
  };

  if (id) await prisma.service.update({ where: { id }, data });
  else await prisma.service.create({ data });

  revalidateSite();
  revalidatePath("/services");
  revalidatePath(`/services/${slug}`);
  revalidatePath("/admin/services");
}

export async function deleteService(id: string) {
  await requireAdmin();
  await prisma.service.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/services");
  revalidatePath("/admin/services");
}

/* ─── Media ─── */
export async function saveMedia(formData: FormData) {
  await requireAdmin();
  await prisma.mediaAsset.create({
    data: {
      url: str(formData, "url"),
      alt: str(formData, "alt") || null,
      folder: str(formData, "folder") || null,
      publicId: str(formData, "publicId") || null,
    },
  });
  revalidatePath("/admin/media");
}

export async function deleteMedia(id: string) {
  await requireAdmin();
  await prisma.mediaAsset.delete({ where: { id } });
  revalidatePath("/admin/media");
}
