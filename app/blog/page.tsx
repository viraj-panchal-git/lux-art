import Image from "next/image";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { getBlogPosts } from "@/lib/content";
import { Footer } from "@/components/sections/Footer";
import { PageEnquiry } from "@/components/layout/PageChrome";
import { IMAGES } from "@/lib/data";

export const metadata = createMetadata({
  title: "Journal",
  description: "Ideas on luxury interiors, materials, and process from LuxLayer.",
  path: "/blog",
  image: IMAGES.hero,
});

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <>
      <section className="page-gutter mx-auto max-w-[1600px] pb-10 pt-36">
        <p className="luxury-eyebrow text-champagne">Journal</p>
        <h1 className="luxury-heading mt-4 text-5xl md:text-7xl">
          Notes on living well.
        </h1>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="luxury-eyebrow mt-5 text-champagne">{post.category}</p>
              <h2 className="luxury-heading mt-2 text-3xl">{post.title}</h2>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <PageEnquiry />
      <Footer />
    </>
  );
}
