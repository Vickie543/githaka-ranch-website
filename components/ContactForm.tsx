"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { livestock } from "@/data/livestock";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[0-9+\s-]+$/, "Enter a valid phone number"),
  county: z.string().min(2, "Please enter your county"),
  livestockInterest: z.string().min(1, "Please select an option"),
  message: z.string().min(5, "Please add a short message"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormData) {
    // Placeholder for future integration with an API route / email service.
    await new Promise((resolve) => setTimeout(resolve, 700));
    console.log("Contact form submission:", data);
    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl bg-primary-50 p-10 text-center"
      >
        <CheckCircle2 className="text-primary-700" size={40} aria-hidden />
        <h3 className="font-display text-xl font-bold text-primary-900">
          Thank you — message received!
        </h3>
        <p className="max-w-sm text-sm text-ink-light">
          We&apos;ll get back to you shortly. For a faster response, call or
          WhatsApp us directly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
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
