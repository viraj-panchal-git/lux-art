"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { submitEnquiry } from "@/lib/actions/enquiry";
import { buildWhatsAppUrl } from "@/lib/constants";
import {
  BUDGET_RANGES,
  COLLECTION_OPTIONS,
  enquirySchema,
  PROJECT_TYPES,
  PROPERTY_TYPES,
  type EnquiryInput,
} from "@/lib/validations/enquiry";

interface EnquiryFormProps {
  defaults?: Partial<EnquiryInput>;
  compact?: boolean;
}

function openWhatsApp(data: EnquiryInput) {
  const url = buildWhatsAppUrl({
    name: data.fullName,
    email: data.email,
    phone: data.phone,
    city: data.city,
    propertyType: data.propertyType,
    projectType: data.projectType,
    budget: data.budget,
    preferredCollection: data.preferredCollection,
    message: data.message,
  });

  // Full redirect so submit always lands in WhatsApp
  window.location.href = url;
}

export function EnquiryForm({ defaults, compact }: EnquiryFormProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      city: "",
      propertyType: "",
      projectType: "",
      budget: "",
      preferredCollection: "Not sure yet",
      message: "",
      ...defaults,
    },
  });

  const onSubmit = handleSubmit((data) => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await submitEnquiry(data);
        if (!result.ok) {
          setError(result.message);
          return;
        }
      } catch {
        setError("We couldn't confirm your enquiry. Please contact us by phone or WhatsApp.");
        return;
      }
      openWhatsApp(data);
    });
  });

  const fieldClass = "luxury-input";

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className={`grid gap-6 ${compact ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label className="luxury-label" htmlFor="fullName">
            Full Name
          </label>
          <input id="fullName" className={fieldClass} {...register("fullName")} />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="phone">
            Phone
          </label>
          <input id="phone" className={fieldClass} {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="email">
            Email
          </label>
          <input id="email" type="email" className={fieldClass} {...register("email")} />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="city">
            City
          </label>
          <input id="city" className={fieldClass} {...register("city")} />
          {errors.city && (
            <p className="mt-1 text-xs text-red-700">{errors.city.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="propertyType">
            Property Type
          </label>
          <select id="propertyType" className={fieldClass} {...register("propertyType")}>
            <option value="">Select</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p className="mt-1 text-xs text-red-700">{errors.propertyType.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="projectType">
            Project Type
          </label>
          <select id="projectType" className={fieldClass} {...register("projectType")}>
            <option value="">Select</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1 text-xs text-red-700">{errors.projectType.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="budget">
            Budget
          </label>
          <select id="budget" className={fieldClass} {...register("budget")}>
            <option value="">Select</option>
            {BUDGET_RANGES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="mt-1 text-xs text-red-700">{errors.budget.message}</p>
          )}
        </div>
        <div>
          <label className="luxury-label" htmlFor="preferredCollection">
            Preferred Collection
          </label>
          <select
            id="preferredCollection"
            className={fieldClass}
            {...register("preferredCollection")}
          >
            {COLLECTION_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="luxury-label" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          className={`${fieldClass} luxury-textarea`}
          rows={4}
          {...register("message")}
        />
      </div>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <div className="pt-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving enquiry…" : "Book Free Consultation"}
        </Button>
      </div>
    </form>
  );
}
