import Image from "next/image";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/content";
import { Footer } from "@/components/sections/Footer";
import { PageEnquiry } from "@/components/layout/PageChrome";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  return post
    ? createMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/blog/${post.slug}`,
        image: post.coverImage,
      })
    : {};
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <article className="page-gutter mx-auto max-w-3xl pb-16 pt-36">
        <p className="luxury-eyebrow text-champagne">{post.category}</p>
        <h1 className="luxury-heading mt-4 text-4xl md:text-6xl">{post.title}</h1>
        <p className="mt-4 text-sm text-muted">{post.publishedAt}</p>
        <div className="relative mt-10 aspect-[16/9] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="800px"
            className="object-cover"
            priority
          />
        </div>
        <div className="luxury-body mt-10 space-y-5 whitespace-pre-line text-muted">
          {post.content}
        </div>
      </article>
      <PageEnquiry />
      <Footer />
    </>
  );
}
