"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized");
  return session.user;
}

export async function updateLeadStatus(
  leadId: string,
  status: string,
  assignedToId?: string,
) {
  await requireAdmin();
  await prisma.lead.update({
    where: { id: leadId },
    data: {
      status,
      ...(assignedToId !== undefined ? { assignedToId: assignedToId || null } : {}),
    },
  });
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${leadId}`);
}

export async function addLeadNote(leadId: string, body: string) {
  const user = await requireAdmin();
  const trimmedBody = body.trim();
  if (!trimmedBody) throw new Error("A note cannot be empty.");

  await prisma.leadNote.create({
    data: { leadId, body: trimmedBody, authorId: user.id },
  });
  revalidatePath(`/admin/leads/${leadId}`);
}
