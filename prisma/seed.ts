import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import {
  BLOG_POSTS,
  COLLECTIONS,
  FAQS,
  MATERIALS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "../lib/data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@luxlayerinteriors.com").toLowerCase();
  const clientEmail = (process.env.CLIENT_EMAIL || "client@luxlayerinteriors.com").toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || "LuxLayer@Admin2026";
  const clientPass = process.env.CLIENT_PASSWORD || "LuxLayer@Client2026";

  const adminHash = await bcrypt.hash(adminPass, 10);
  const clientHash = await bcrypt.hash(clientPass, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash: adminHash, role: "ADMIN", name: "LuxLayer Admin" },
    create: {
      email: adminEmail,
      passwordHash: adminHash,
      name: "LuxLayer Admin",
      role: "ADMIN",
      phone: "+919714646592",
    },
  });

  const client = await prisma.user.upsert({
    where: { email: clientEmail },
    update: { passwordHash: clientHash, role: "CLIENT", name: "Demo Client" },
    create: {
      email: clientEmail,
      passwordHash: clientHash,
      name: "Demo Client",
      role: "CLIENT",
      phone: "+919876543210",
    },
  });

  for (const [i, p] of PROJECTS.entries()) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        title: p.title,
        location: p.location,
        category: p.category,
        year: p.year,
        description: p.description,
        image: p.image,
        imageAlt: p.imageAlt,
        story: p.story,
        materials: JSON.stringify(p.materials),
        gallery: JSON.stringify(p.gallery),
        beforeAfter: p.beforeAfter ? JSON.stringify(p.beforeAfter) : null,
        videoUrl: p.videoUrl || null,
        testimonial: p.testimonial ? JSON.stringify(p.testimonial) : null,
        relatedIds: JSON.stringify(p.relatedIds),
        featured: !!p.featured,
        published: true,
      },
    });
    void i;
  }

  for (const [i, c] of COLLECTIONS.entries()) {
    await prisma.collection.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        slug: c.slug,
        name: c.name,
        tagline: c.tagline,
        story: c.story,
        lifestyle: c.lifestyle,
        features: JSON.stringify(c.features),
        materialStandard: c.materialStandard,
        warranty: c.warranty,
        recommendedProperty: c.recommendedProperty,
        upgradePath: c.upgradePath,
        gallery: JSON.stringify(c.gallery),
        faqs: JSON.stringify(c.faqs),
        order: i,
      },
    });
  }

  for (const [i, s] of SERVICES.entries()) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        slug: s.slug,
        name: s.name,
        category: s.category,
        tagline: s.tagline,
        description: s.description,
        heroImage: s.heroImage,
        features: JSON.stringify(s.features),
        gallery: JSON.stringify(s.gallery),
        faqs: JSON.stringify(s.faqs),
        collectionSlug: s.collectionSlug,
        order: i,
      },
    });
  }

  for (const [i, m] of MATERIALS.entries()) {
    await prisma.material.upsert({
      where: { slug: m.slug },
      update: {},
      create: {
        slug: m.slug,
        brand: m.brand,
        category: m.category,
        description: m.description,
        whyWeUse: m.whyWeUse,
        image: m.image || null,
        order: i,
      },
    });
  }

  const existingFaqs = await prisma.faq.count();
  if (existingFaqs === 0) {
    for (const [i, f] of FAQS.entries()) {
      await prisma.faq.create({
        data: {
          question: f.question,
          answer: f.answer,
          category: f.category || "general",
          order: i,
        },
      });
    }
  }

  const existingTestimonials = await prisma.testimonial.count();
  if (existingTestimonials === 0) {
    for (const [i, t] of TESTIMONIALS.entries()) {
      await prisma.testimonial.create({
        data: {
          quote: t.quote,
          attribution: t.attribution,
          location: t.location || null,
          rating: t.rating || 5,
          order: i,
        },
      });
    }
  }

  for (const post of BLOG_POSTS) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        category: post.category,
        publishedAt: new Date(post.publishedAt),
      },
    });
  }

  const existingClientProject = await prisma.clientProject.findFirst({
    where: { userId: client.id },
  });
  if (!existingClientProject) {
    await prisma.clientProject.create({
      data: {
        userId: client.id,
        title: "Bodakdev 3 BHK Residence",
        location: "Ahmedabad, Gujarat",
        status: "In Progress",
        progress: 62,
        startDate: new Date("2026-01-15"),
        endDate: new Date("2026-05-30"),
        timeline: JSON.stringify([
          { label: "Design locked", done: true, date: "2026-01-28" },
          { label: "Civil & electrical", done: true, date: "2026-02-20" },
          { label: "Carcass installation", done: true, date: "2026-03-15" },
          { label: "Finishing & paint", done: false, date: "2026-04-10" },
          { label: "Handover", done: false, date: "2026-05-30" },
        ]),
        documents: JSON.stringify([
          { name: "Signed Proposal.pdf", url: "#" },
          { name: "Material Schedule.pdf", url: "#" },
        ]),
        drawings: JSON.stringify([
          { name: "Floor Plan — Rev C", url: "#" },
          { name: "Kitchen Elevation", url: "#" },
        ]),
        designs3d: JSON.stringify([
          { name: "Living Room Walkthrough", url: "#" },
          { name: "Primary Suite View", url: "#" },
        ]),
        invoices: JSON.stringify([
          { name: "Invoice #LL-1042", amount: "₹4,50,000", status: "Paid", url: "#" },
          { name: "Invoice #LL-1058", amount: "₹3,20,000", status: "Due", url: "#" },
        ]),
        warranty: JSON.stringify({
          status: "Activates on handover",
          coverage: "Workmanship — 5 years",
          digitalId: "Pending handover",
        }),
        updates: JSON.stringify([
          {
            date: "2026-03-18",
            title: "Wardrobe carcasses installed",
            body: "Primary and guest wardrobes aligned. Soft-close hardware pending finishing stage.",
          },
          {
            date: "2026-03-10",
            title: "Stone countertops templated",
            body: "Kitchen and vanity templates approved. Fabrication scheduled.",
          },
        ]),
      },
    });
  }

  console.log("Seed complete:", { admin: admin.email, client: client.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
