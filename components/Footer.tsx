import Image from "next/image";
import { Facebook, MessageCircle } from "lucide-react";
import { SITE_CONFIG, whatsappHref } from "@/lib/utils";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Livestock", href: "#livestock" },
  { label: "About", href: "#about" },
  { label: "Visit", href: "#visit" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary-950 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative block h-10 w-10 overflow-hidden rounded-full">
                <Image
                  src="/images/logo.jpg"
                  alt="Githaka Ranch logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <span className="font-display text-lg font-bold">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-white/70">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/80 hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Contact
            </h3>
            <p className="mt-4 text-sm text-white/80">{SITE_CONFIG.phoneDisplay}</p>
            <p className="mt-1 text-sm text-white/60">{SITE_CONFIG.location.line}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Follow Us
            </h3>
            <div className="mt-4 flex gap-3">
              <a
                href={whatsappHref()}
                aria-label="Chat with us on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Githaka Ranch on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © 2026 {SITE_CONFIG.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
