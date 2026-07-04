import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_CONFIG = {
  name: "Githaka Ranch",
  tagline: "Premium Livestock for Kenyan Farmers",
  phoneDisplay: "0785 502 321",
  phoneE164: "+254785502321",
  whatsappNumber: "254785502321",
  url: "https://githakaranch.co.ke",
  established: 1998,
};

export function telHref(phone: string = SITE_CONFIG.phoneE164) {
  return `tel:${phone}`;
}

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatKsh(amount: number) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("KES", "KSh");
}
