import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[+\d\s()-]{10,15}$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  city: z.string().min(2, "Enter your city"),
  propertyType: z.string().min(1, "Select property type"),
  projectType: z.string().min(1, "Select project type"),
  budget: z.string().min(1, "Select a budget range"),
  preferredCollection: z.string().optional(),
  message: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const PROPERTY_TYPES = [
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK",
  "5 BHK",
  "Villa",
  "Bungalow",
  "Farmhouse",
  "Penthouse",
  "Apartment",
  "Office",
  "Showroom",
  "Restaurant",
  "Hotel",
  "Clinic",
  "Salon",
  "Hospital",
  "Other",
] as const;

export const PROJECT_TYPES = [
  "New Interior",
  "Renovation",
  "Partial Makeover",
  "Commercial Fit-out",
  "Consultation Only",
] as const;

export const BUDGET_RANGES = [
  "Under ₹15 Lakh",
  "₹15 – 30 Lakh",
  "₹30 – 50 Lakh",
  "₹50 Lakh – 1 Crore",
  "Above ₹1 Crore",
  "Prefer to discuss",
] as const;

export const COLLECTION_OPTIONS = [
  "Essential",
  "Premium",
  "Luxury",
  "Signature",
  "Bespoke",
  "Not sure yet",
] as const;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const ticketSchema = z.object({
  subject: z.string().min(3),
  body: z.string().min(10),
  clientProjectId: z.string().optional(),
});

export const leadNoteSchema = z.object({
  leadId: z.string(),
  body: z.string().min(1),
});

export const leadStatusSchema = z.object({
  leadId: z.string(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST"]),
  assignedToId: z.string().optional().nullable(),
});
