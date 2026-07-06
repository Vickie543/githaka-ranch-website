"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X, CalendarCheck } from "lucide-react";
import { cn, SITE_CONFIG, telHref } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Livestock", href: "#livestock" },
  { label: "About", href: "#about" },
  { label: "Visit", href: "#visit" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 shadow-card backdrop-blur"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link href="#home" className="flex items-center gap-3">
          <span
            className={cn(
              "relative block h-11 w-11 overflow-hidden rounded-full ring-2 transition",
              scrolled ? "ring-primary/30" : "ring-white/70"
            )}
          >
            <Image
              src="/images/logo.jpg"
              alt="Githaka Ranch logo"
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block font-display text-lg font-bold",
                scrolled ? "text-primary-800" : "text-white"
              )}
            >
              Githaka Ranch
            </span>
            <span
              className={cn(
                "block text-[11px] uppercase tracking-[0.16em]",
                scrolled ? "text-secondary-600" : "text-white/80"
              )}
            >
              Est. 1998
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  "text-sm font-semibold transition hover:text-accent-600",
                  scrolled ? "text-ink" : "text-white"
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#visit"
            className={cn(
              "inline-flex items-center gap-2 rounded-md border-2 px-5 py-3 text-sm font-semibold transition",
              scrolled
                ? "border-secondary-600 text-secondary-700 hover:bg-secondary-50"
                : "border-white/70 text-white hover:border-white hover:bg-white/10"
            )}
          >
            <CalendarCheck size={16} aria-hidden />
            Book Farm Visit
          </a>
          <a href={telHref()} className="btn-call">
            <Phone size={16} aria-hidden />
            Call Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn(
            "rounded-md p-2 md:hidden",
            scrolled ? "text-ink" : "text-white"
          )}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-white px-4 py-4 shadow-card md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-semibold text-ink hover:bg-primary-50"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#visit"
            onClick={() => setOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border-2 border-secondary-600 px-5 py-3 text-sm font-semibold text-secondary-700 hover:bg-secondary-50"
          >
            <CalendarCheck size={16} aria-hidden />
            Book Farm Visit
          </a>
          <a
            href={telHref()}
            className="btn-call mt-3 w-full"
            onClick={() => setOpen(false)}
          >
            <Phone size={16} aria-hidden />
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
