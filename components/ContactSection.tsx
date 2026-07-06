import { Phone, MessageCircle, MapPin, Truck } from "lucide-react";
import { SITE_CONFIG, telHref, whatsappHref, googleMapsEmbedUrl, googleMapsDirectionsUrl } from "@/lib/utils";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-primary-900 py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="section-eyebrow bg-accent text-primary-950">
            <span className="ear-tag-hole" />
            Contact
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
            Ready to Grow Your Herd?
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Call or WhatsApp us directly for the fastest response, or send a
            message and we&apos;ll get back to you.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <a
              href={telHref()}
              className="flex items-center gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/15"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary-950">
                <Phone size={20} aria-hidden />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-white/60">
                  Call us
                </span>
                <span className="font-display text-lg font-bold">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={whatsappHref(
                "Hello Githaka Ranch, I'd like to inquire about your livestock."
              )}
              className="flex items-center gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/15"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle size={20} aria-hidden />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-white/60">
                  WhatsApp us
                </span>
                <span className="font-display text-lg font-bold">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={googleMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl bg-white/10 p-4 transition hover:bg-white/15"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                <MapPin size={20} aria-hidden />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-white/60">
                  Farm location
                </span>
                <span className="font-display text-lg font-bold">
                  {SITE_CONFIG.location.line}
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-xl bg-white/10 p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                <Truck size={20} aria-hidden />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-white/60">
                  Delivery
                </span>
                <span className="font-display text-lg font-bold">
                  Nationwide across Kenya
                </span>
              </span>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl ring-1 ring-white/15">
            <iframe
              title="Githaka Ranch location — Naromoru, Nyeri County, Kenya"
              src={googleMapsEmbedUrl()}
              width="100%"
              height="220"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
