import { describe, it, expect, vi, afterEach } from "vitest";
import {
  cn,
  SITE_CONFIG,
  telHref,
  whatsappHref,
  formatKsh,
  googleMapsEmbedUrl,
  googleMapsDirectionsUrl,
  isAllowedAppointmentDay,
  meetsMinimumNotice,
} from "@/lib/utils";

describe("cn", () => {
  it("joins multiple class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("ignores falsy values", () => {
    expect(cn("a", false, null, undefined, "", "b")).toBe("a b");
  });

  it("supports conditional object syntax", () => {
    expect(cn("base", { active: true, hidden: false })).toBe("base active");
  });

  it("merges conflicting tailwind classes keeping the last", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("returns an empty string when given no arguments", () => {
    expect(cn()).toBe("");
  });
});

describe("telHref", () => {
  it("defaults to the configured E.164 phone number", () => {
    expect(telHref()).toBe(`tel:${SITE_CONFIG.phoneE164}`);
    expect(telHref()).toBe("tel:+254785502321");
  });

  it("uses a custom phone number when provided", () => {
    expect(telHref("+254700000000")).toBe("tel:+254700000000");
  });
});

describe("whatsappHref", () => {
  it("builds a bare wa.me link when no message is given", () => {
    expect(whatsappHref()).toBe(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}`
    );
    expect(whatsappHref()).toBe("https://wa.me/254785502321");
  });

  it("appends a url-encoded text query when a message is given", () => {
    expect(whatsappHref("Hello there")).toBe(
      "https://wa.me/254785502321?text=Hello%20there"
    );
  });

  it("encodes special characters in the message", () => {
    expect(whatsappHref("Sahiwal & goats?")).toBe(
      "https://wa.me/254785502321?text=Sahiwal%20%26%20goats%3F"
    );
  });

  it("treats an empty string message as no message", () => {
    expect(whatsappHref("")).toBe("https://wa.me/254785502321");
  });
});

describe("formatKsh", () => {
  it("formats a whole number with a KSh prefix and grouped thousands", () => {
    // The Shilling symbol casing depends on the ICU build, so match loosely.
    expect(formatKsh(15000)).toMatch(/^K[Ss]h\s?15,000$/);
  });

  it("formats zero", () => {
    expect(formatKsh(0)).toMatch(/^K[Ss]h\s?0$/);
  });

  it("rounds fractional amounts to whole numbers with no decimals", () => {
    const formatted = formatKsh(105000.75);
    expect(formatted).toContain("105,001");
    expect(formatted).not.toContain(".");
  });

  it("never contains the raw KES currency code", () => {
    expect(formatKsh(65000)).not.toContain("KES");
  });
});

describe("googleMapsEmbedUrl", () => {
  it("embeds the url-encoded ranch location", () => {
    const url = googleMapsEmbedUrl();
    expect(url).toContain(encodeURIComponent(SITE_CONFIG.location.line));
    expect(url).toContain("output=embed");
    expect(url.startsWith("https://maps.google.com/maps?q=")).toBe(true);
  });
});

describe("googleMapsDirectionsUrl", () => {
  it("builds a directions search url with the encoded location", () => {
    const url = googleMapsDirectionsUrl();
    expect(url).toContain(encodeURIComponent(SITE_CONFIG.location.line));
    expect(url).toContain("api=1");
    expect(url.startsWith("https://www.google.com/maps/search/")).toBe(true);
  });
});

describe("isAllowedAppointmentDay", () => {
  it("returns true for Wednesday", () => {
    // 2026-07-08 is a Wednesday
    expect(isAllowedAppointmentDay(new Date("2026-07-08T12:00:00"))).toBe(true);
  });

  it("returns true for Saturday", () => {
    // 2026-07-11 is a Saturday
    expect(isAllowedAppointmentDay(new Date("2026-07-11T12:00:00"))).toBe(true);
  });

  it("returns false for other weekdays", () => {
    // 2026-07-09 Thu, 2026-07-10 Fri, 2026-07-12 Sun, 2026-07-13 Mon
    expect(isAllowedAppointmentDay(new Date("2026-07-09T12:00:00"))).toBe(
      false
    );
    expect(isAllowedAppointmentDay(new Date("2026-07-10T12:00:00"))).toBe(
      false
    );
    expect(isAllowedAppointmentDay(new Date("2026-07-12T12:00:00"))).toBe(
      false
    );
    expect(isAllowedAppointmentDay(new Date("2026-07-13T12:00:00"))).toBe(
      false
    );
  });

  it("only allows exactly two days of the week", () => {
    const allowed = Array.from({ length: 7 }, (_, day) => {
      // 2026-07-05 is a Sunday (day 0); add `day` days.
      const d = new Date("2026-07-05T12:00:00");
      d.setDate(d.getDate() + day);
      return isAllowedAppointmentDay(d);
    }).filter(Boolean);
    expect(allowed).toHaveLength(2);
  });
});

describe("meetsMinimumNotice", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const freezeToday = (iso: string) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(iso));
  };

  it("returns false for today (0 days notice)", () => {
    freezeToday("2026-07-08T09:00:00");
    expect(meetsMinimumNotice(new Date("2026-07-08T15:00:00"))).toBe(false);
  });

  it("returns false one day out (below the 2-day minimum)", () => {
    freezeToday("2026-07-08T09:00:00");
    expect(meetsMinimumNotice(new Date("2026-07-09T15:00:00"))).toBe(false);
  });

  it("returns true exactly at the minimum notice boundary", () => {
    freezeToday("2026-07-08T09:00:00");
    expect(meetsMinimumNotice(new Date("2026-07-10T00:30:00"))).toBe(true);
  });

  it("returns true well beyond the minimum notice", () => {
    freezeToday("2026-07-08T09:00:00");
    expect(meetsMinimumNotice(new Date("2026-07-20T15:00:00"))).toBe(true);
  });

  it("returns false for dates in the past", () => {
    freezeToday("2026-07-08T09:00:00");
    expect(meetsMinimumNotice(new Date("2026-07-01T15:00:00"))).toBe(false);
  });

  it("ignores the time of day when counting notice days", () => {
    freezeToday("2026-07-08T23:59:00");
    // Target is 2 calendar days ahead regardless of the late hour today.
    expect(meetsMinimumNotice(new Date("2026-07-10T00:01:00"))).toBe(true);
  });
});

describe("SITE_CONFIG", () => {
  it("keeps the WhatsApp number as the E.164 phone without the leading +", () => {
    expect(SITE_CONFIG.whatsappNumber).toBe(
      SITE_CONFIG.phoneE164.replace("+", "")
    );
  });

  it("exposes the appointment policy used by the contact form", () => {
    expect(SITE_CONFIG.appointment.minNoticeDays).toBe(2);
    expect(SITE_CONFIG.appointment.days).toEqual(["Wednesday", "Saturday"]);
  });
});
