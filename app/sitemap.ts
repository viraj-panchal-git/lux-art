import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { BLOG_POSTS, COLLECTIONS, PROJECTS, SERVICES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
  });

  const staticPaths = [
    "",
    "/about",
    "/why-luxlayer",
    "/process",
    "/materials",
    "/warranty",
    "/services",
    "/collections",
    "/portfolio",
    "/blog",
    "/cost-calculator",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
  ];

  return [
    ...staticPaths.map((path) => entry(path, path === "" ? 1 : 0.7)),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...COLLECTIONS.map((c) => entry(`/collections/${c.slug}`, 0.8)),
    ...PROJECTS.map((p) => entry(`/portfolio/${p.slug}`, 0.8)),
    ...BLOG_POSTS.map((b) => entry(`/blog/${b.slug}`, 0.6)),
  ];
}
