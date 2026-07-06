import { CalendarCheck, Phone, MessageCircle, Clock, Wallet, CalendarDays } from "lucide-react";
import { SITE_CONFIG, telHref, whatsappHref } from "@/lib/utils";

const POLICY_ITEMS = [
  {
    icon: Wallet,
    label: "Appointment Fee",
    value: SITE_CONFIG.appointment.feeLabel,
  },
  {
    icon: CalendarDays,
    label: "Visiting Days",
    value: "Wednesday & Saturday only",
  },
  {
    icon: Clock,
    label: "Advance Booking",
    value: `At least ${SITE_CONFIG.appointment.minNoticeDays} days before your visit`,
  },
];

export default function FarmVisit() {
  return (
    <section
      id="visit"
      className="scroll-mt-20 bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow bg-secondary-700">
            <span className="ear-tag-hole" />
            Visit Githaka Ranch
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold text-primary-900 sm:text-4xl">
            Inspect Livestock Before You Buy
          </h2>
          <p className="mt-4 text-ink-light">
            Customers may visit the farm to inspect livestock before
            purchasing. Visits are by appointment only, and appointment
            confirmation is required before visiting.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {POLICY_ITEMS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white p-6 text-center shadow-card ring-1 ring-black/5"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-800 text-white">
                <item.icon size={20} aria-hidden />
              </span>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-secondary-700">
                {item.label}
              </h3>
              <p className="mt-1 font-display text-lg font-bold text-primary-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn-call !bg-secondary-600 hover:!bg-secondary-700">
            <CalendarCheck size={18} aria-hidden />
            Book Appointment
          </a>
          <a href={telHref()} className="btn-call">
            <Phone size={18} aria-hidden />
            Call Now
          </a>
          <a
            href={whatsappHref(
              "Hello Githaka Ranch, I'd like to book a farm visit appointment."
            )}
            className="btn-whatsapp"
          >
            <MessageCircle size={18} aria-hidden />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
