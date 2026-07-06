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
  location: {
    line: "Naromoru, Nyeri County, Kenya",
    town: "Naromoru",
    county: "Nyeri County",
    country: "Kenya",
    countryCode: "KE",
    // Approximate coordinates for Naromoru, Nyeri County
    latitude: -0.1833,
    longitude: 37.1667,
  },
  appointment: {
    fee: 2500,
    feeLabel: "KES 2,500",
    days: ["Wednesday", "Saturday"] as const,
    minNoticeDays: 2,
  },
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

export function googleMapsEmbedUrl() {
  const { line } = SITE_CONFIG.location;
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    line
  )}&t=&z=11&ie=UTF8&iwloc=&output=embed`;
}

export function googleMapsDirectionsUrl() {
  const { line } = SITE_CONFIG.location;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    line
  )}`;
}

/** Returns true if the given date is a Wednesday or Saturday. */
export function isAllowedAppointmentDay(date: Date) {
  const day = date.getDay(); // 0 = Sun ... 6 = Sat
  return day === 3 || day === 6; // Wednesday or Saturday
}

/** Returns true if the given date is at least `minNoticeDays` from today. */
export function meetsMinimumNotice(date: Date) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const diffDays = Math.round(
    (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diffDays >= SITE_CONFIG.appointment.minNoticeDays;
}
