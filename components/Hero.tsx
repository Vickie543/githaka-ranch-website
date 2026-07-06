import Image from "next/image";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { SITE_CONFIG, telHref, whatsappHref } from "@/lib/utils";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-end overflow-hidden bg-primary-900"
    >
      <Image
        src="/images/sahiwal-herd.jpg"
        alt="Herd of healthy Sahiwal cattle at Githaka Ranch"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-950/95 via-primary-950/60 to-primary-900/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-40 sm:px-6 lg:px-8 lg:pb-24">
        <span className="section-eyebrow">
          <span className="ear-tag-hole" />
          Githaka Ranch &middot; Est. {SITE_CONFIG.established}
        </span>

        <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          Healthy Livestock. Trusted Farmers. Fair Prices.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          We supply premium Sahiwal cattle, dairy cows, Girolando heifers,
          Doper sheep, and Boer goats across Kenya. Healthy animals,
          affordable prices, and trusted service.
        </p>

        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-white/80">
          <MapPin size={16} className="text-accent" aria-hidden />
          {SITE_CONFIG.location.line}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={telHref()} className="btn-call">
            <Phone size={18} aria-hidden />
            Call Now
          </a>
          <a
            href={whatsappHref(
              "Hello Githaka Ranch, I'd like to inquire about your livestock."
            )}
            className="btn-whatsapp"
          >
            <MessageCircle size={18} aria-hidden />
            WhatsApp Us
          </a>
          <a href="#livestock" className="btn-outline">
            View Livestock
          </a>
        </div>

        <p className="mt-6 text-sm text-white/70">
          Reach us directly on{" "}
          <a href={telHref()} className="font-semibold text-white underline underline-offset-4">
            {SITE_CONFIG.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
