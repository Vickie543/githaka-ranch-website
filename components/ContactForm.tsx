"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send, Info, AlertCircle } from "lucide-react";
import { livestock } from "@/data/livestock";
import {
  SITE_CONFIG,
  isAllowedAppointmentDay,
  meetsMinimumNotice,
} from "@/lib/utils";

const INQUIRY_TYPES = [
  "Livestock Purchase",
  "Farm Visit Appointment",
  "Delivery Inquiry",
  "General Inquiry",
] as const;

const contactSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    phone: z
      .string()
      .min(10, "Enter a valid phone number")
      .regex(/^[0-9+\s-]+$/, "Enter a valid phone number"),
    county: z.string().min(2, "Please enter your county"),
    inquiryType: z.enum(INQUIRY_TYPES, {
      errorMap: () => ({ message: "Please select an inquiry type" }),
    }),
    livestockInterest: z.string().min(1, "Please select an option"),
    preferredVisitDate: z.string().optional(),
    message: z.string().min(5, "Please add a short message"),
  })
  .superRefine((data, ctx) => {
    if (data.inquiryType !== "Farm Visit Appointment") return;

    if (!data.preferredVisitDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredVisitDate"],
        message: "Please select a preferred visit date",
      });
      return;
    }

    const date = new Date(`${data.preferredVisitDate}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredVisitDate"],
        message: "Please select a valid date",
      });
      return;
    }

    if (!isAllowedAppointmentDay(date)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredVisitDate"],
        message: "Appointments are only available on Wednesdays and Saturdays",
      });
    }

    if (!meetsMinimumNotice(date)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredVisitDate"],
        message: `Please choose a date at least ${SITE_CONFIG.appointment.minNoticeDays} days from today`,
      });
    }
  });

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedInquiryType, setSubmittedInquiryType] = useState<
    (typeof INQUIRY_TYPES)[number] | null
  >(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const inquiryType = watch("inquiryType");
  const isFarmVisit = inquiryType === "Farm Visit Appointment";

  async function onSubmit(data: ContactFormData) {
    setSubmitError(null);
    try {
      // Placeholder for future integration with an API route / email service.
      await new Promise((resolve) => setTimeout(resolve, 700));
      setSubmittedInquiryType(data.inquiryType);
      setSubmitted(true);
      reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setSubmitError(
        "Something went wrong while sending your message. Please try again, or call/WhatsApp us directly.",
      );
    }
  }

  if (submitted) {
    const isVisitSuccess = submittedInquiryType === "Farm Visit Appointment";
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl bg-primary-50 p-10 text-center"
      >
        <CheckCircle2 className="text-primary-700" size={40} aria-hidden />
        <h3 className="font-display text-xl font-bold text-primary-900">
          {isVisitSuccess ? "Appointment request received!" : "Thank you — message received!"}
        </h3>
        <p className="max-w-sm text-sm text-ink-light">
          {isVisitSuccess
            ? "Thank you for your appointment request. Our team will contact you via phone or WhatsApp to confirm your booking and provide payment instructions for the KES 2,500 appointment fee."
            : "We\u2019ll get back to you shortly. For a faster response, call or WhatsApp us directly."}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setSubmittedInquiryType(null);
          }}
          className="mt-2 text-sm font-semibold text-primary-700 underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-5 rounded-2xl bg-white p-6 shadow-card ring-1 ring-black/5 sm:p-8"
    >
      <div>
        <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-ink">
          Full Name
        </label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          {...register("fullName")}
          className="w-full rounded-md border border-black/10 px-4 py-2.5 text-sm focus-visible:border-primary-600"
        />
        {errors.fullName && (
          <p id="fullName-error" className="mt-1 text-xs text-red-600">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="07XX XXX XXX"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
          className="w-full rounded-md border border-black/10 px-4 py-2.5 text-sm focus-visible:border-primary-600"
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1 text-xs text-red-600">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="county" className="mb-1.5 block text-sm font-semibold text-ink">
          County
        </label>
        <input
          id="county"
          type="text"
          placeholder="e.g. Nakuru"
          aria-invalid={!!errors.county}
          aria-describedby={errors.county ? "county-error" : undefined}
          {...register("county")}
          className="w-full rounded-md border border-black/10 px-4 py-2.5 text-sm focus-visible:border-primary-600"
        />
        {errors.county && (
          <p id="county-error" className="mt-1 text-xs text-red-600">
            {errors.county.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="inquiryType" className="mb-1.5 block text-sm font-semibold text-ink">
          Inquiry Type
        </label>
        <select
          id="inquiryType"
          defaultValue=""
          aria-invalid={!!errors.inquiryType}
          aria-describedby={errors.inquiryType ? "inquiryType-error" : undefined}
          {...register("inquiryType")}
          className="w-full rounded-md border border-black/10 bg-white px-4 py-2.5 text-sm focus-visible:border-primary-600"
        >
          <option value="" disabled>
            Select an inquiry type
          </option>
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.inquiryType && (
          <p id="inquiryType-error" className="mt-1 text-xs text-red-600">
            {errors.inquiryType.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="livestockInterest"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Livestock Interested In
        </label>
        <select
          id="livestockInterest"
          defaultValue=""
          aria-invalid={!!errors.livestockInterest}
          aria-describedby={
            errors.livestockInterest ? "livestock-error" : undefined
          }
          {...register("livestockInterest")}
          className="w-full rounded-md border border-black/10 bg-white px-4 py-2.5 text-sm focus-visible:border-primary-600"
        >
          <option value="" disabled>
            Select a breed
          </option>
          {livestock.map((item) => (
            <option key={item.slug} value={item.name}>
              {item.name}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        {errors.livestockInterest && (
          <p id="livestock-error" className="mt-1 text-xs text-red-600">
            {errors.livestockInterest.message}
          </p>
        )}
      </div>

      {isFarmVisit && (
        <div>
          <label
            htmlFor="preferredVisitDate"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Preferred Visit Date
          </label>
          <input
            id="preferredVisitDate"
            type="date"
            aria-invalid={!!errors.preferredVisitDate}
            aria-describedby={
              errors.preferredVisitDate ? "preferredVisitDate-error" : "preferredVisitDate-hint"
            }
            {...register("preferredVisitDate")}
            className="w-full rounded-md border border-black/10 px-4 py-2.5 text-sm focus-visible:border-primary-600"
          />
          <p id="preferredVisitDate-hint" className="mt-1 text-xs text-ink-light">
            Visits are available on Wednesdays and Saturdays only, at least{" "}
            {SITE_CONFIG.appointment.minNoticeDays} days from today.
          </p>
          {errors.preferredVisitDate && (
            <p id="preferredVisitDate-error" className="mt-1 text-xs text-red-600">
              {errors.preferredVisitDate.message}
            </p>
          )}

          <div className="mt-3 flex items-start gap-2 rounded-lg bg-accent-50 p-3 text-sm text-secondary-800">
            <Info size={16} className="mt-0.5 shrink-0 text-accent-600" aria-hidden />
            <span>
              <strong>Farm Visit Appointment Fee:</strong> {SITE_CONFIG.appointment.feeLabel}
            </span>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className="w-full rounded-md border border-black/10 px-4 py-2.5 text-sm focus-visible:border-primary-600"
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-xs text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />
          <span>{submitError}</span>
        </div>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-call justify-center">
        {isSubmitting ? (
          <Loader2 size={16} className="animate-spin" aria-hidden />
        ) : (
          <Send size={16} aria-hidden />
        )}
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
