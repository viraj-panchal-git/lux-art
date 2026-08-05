"use server";

import { prisma } from "@/lib/prisma";
import { sendLeadEmails } from "@/lib/email";
import { enquirySchema, type EnquiryInput } from "@/lib/validations/enquiry";

export type EnquiryResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

export async function submitEnquiry(raw: EnquiryInput): Promise<EnquiryResult> {
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the form fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = parsed.data;

  try {
    await prisma.lead.create({
      data: {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email.toLowerCase(),
        city: data.city,
        propertyType: data.propertyType,
        projectType: data.projectType,
        budget: data.budget,
        preferredCollection: data.preferredCollection || null,
        message: data.message || null,
      },
    });
  } catch (err) {
    console.error("[lead] database error", err);
    return {
      ok: false,
      message: "We could not save your enquiry. Please try WhatsApp or call us.",
    };
  }

  try {
    await sendLeadEmails(data);
  } catch (err) {
    console.error("[lead] email error", err);
  }

  return {
    ok: true,
    message:
      "Thank you. Your consultation request is with our team — we will respond within one business day.",
  };
}
