import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function escapeCsv(value: string | null | undefined) {
  return `"${(value || "").replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") return new Response("Unauthorized", { status: 401 });

  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  const header = ["Name", "Email", "Phone", "City", "Property Type", "Project Type", "Budget", "Collection", "Status", "Received"];
  const rows = leads.map((lead) => [lead.fullName, lead.email, lead.phone, lead.city, lead.propertyType, lead.projectType, lead.budget, lead.preferredCollection, lead.status, lead.createdAt.toISOString()].map(escapeCsv).join(","));
  return new Response([header.join(","), ...rows].join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="luxlayer-leads.csv"',
    },
  });
}
