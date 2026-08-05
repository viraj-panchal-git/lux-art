import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/constants";
import type { EnquiryInput } from "@/lib/validations/enquiry";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendLeadEmails(data: EnquiryInput) {
  const resend = getResend();
  if (!resend) {
    console.info("[email] RESEND_API_KEY not set — skipping email send", data.email);
    return { sent: false as const };
  }

  const adminHtml = `
    <h2>New LuxLayer Enquiry</h2>
    <p><strong>Name:</strong> ${data.fullName}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>City:</strong> ${data.city}</p>
    <p><strong>Property:</strong> ${data.propertyType}</p>
    <p><strong>Project:</strong> ${data.projectType}</p>
    <p><strong>Budget:</strong> ${data.budget}</p>
    <p><strong>Collection:</strong> ${data.preferredCollection || "—"}</p>
    <p><strong>Message:</strong> ${data.message || "—"}</p>
  `;

  const customerHtml = `
    <p>Dear ${data.fullName},</p>
    <p>Thank you for writing to <strong>LuxLayer Interiors</strong>. We have received your enquiry and will respond within one business day.</p>
    <p>Should you wish to speak sooner, call or WhatsApp us on <strong>+91 9714646592</strong>.</p>
    <p>With regards,<br/>LuxLayer Interiors<br/>Ahmedabad · PAN India</p>
  `;

  const from =
    process.env.EMAIL_FROM || "LuxLayer Interiors <onboarding@resend.dev>";

  await Promise.all([
    resend.emails.send({
      from,
      to: CONTACT_EMAIL,
      subject: `New enquiry — ${data.fullName} (${data.city})`,
      html: adminHtml,
    }),
    resend.emails.send({
      from,
      to: data.email,
      subject: "We received your LuxLayer consultation request",
      html: customerHtml,
    }),
  ]);

  return { sent: true as const };
}
