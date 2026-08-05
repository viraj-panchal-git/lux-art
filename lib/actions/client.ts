"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function createSupportTicket(
  subject: string,
  body: string,
  clientProjectId?: string,
) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "CLIENT") {
    throw new Error("Unauthorized");
  }

  if (!subject.trim() || !body.trim()) {
    throw new Error("Please include a subject and message.");
  }

  if (clientProjectId) {
    const project = await prisma.clientProject.findFirst({
      where: { id: clientProjectId, userId: session.user.id },
    });
    if (!project) throw new Error("Project not found.");
  }

  await prisma.supportTicket.create({
    data: {
      userId: session.user.id,
      subject: subject.trim(),
      body: body.trim(),
      clientProjectId: clientProjectId || null,
    },
  });
  revalidatePath("/dashboard/support");
}
