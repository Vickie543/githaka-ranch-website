import { describe, it, expect } from "vitest";
import { livestock, getLivestockBySlug } from "@/data/livestock";
import type { Livestock } from "@/types";

const CATEGORIES: Livestock["category"][] = [
  "cattle",
  "dairy",
  "heifer",
  "sheep",
  "goat",
];

describe("getLivestockBySlug", () => {
  it("returns the matching entry for a known slug", () => {
    const item = getLivestockBySlug("sahiwal-cattle");
    expect(item).toBeDefined();
    expect(item?.name).toBe("Sahiwal Cattle");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getLivestockBySlug("does-not-exist")).toBeUndefined();
  });

  it("is case-sensitive", () => {
    expect(getLivestockBySlug("SAHIWAL-CATTLE")).toBeUndefined();
  });

  it("resolves every slug present in the catalogue", () => {
    for (const entry of livestock) {
      expect(getLivestockBySlug(entry.slug)).toBe(entry);
    }
  });
});

describe("livestock data integrity", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(livestock)).toBe(true);
    expect(livestock.length).toBeGreaterThan(0);
  });

  it("has unique slugs", () => {
    const slugs = livestock.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("uses only valid categories", () => {
    for (const entry of livestock) {
      expect(CATEGORIES).toContain(entry.category);
    }
  });

  it("has at least one pricing tier per entry", () => {
    for (const entry of livestock) {
      expect(entry.pricing.length).toBeGreaterThan(0);
    }
  });

  it("has positive numeric prices with non-empty labels", () => {
    for (const entry of livestock) {
      for (const tier of entry.pricing) {
        expect(tier.price).toBeGreaterThan(0);
        expect(Number.isFinite(tier.price)).toBe(true);
        expect(tier.label.trim().length).toBeGreaterThan(0);
        expect(tier.priceLabel.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("uses image paths under /images/", () => {
    for (const entry of livestock) {
      expect(entry.image.startsWith("/images/")).toBe(true);
      for (const src of entry.gallery) {
        expect(src.startsWith("/images/")).toBe(true);
      }
    }
  });

  it("includes the primary image somewhere in its gallery", () => {
    for (const entry of livestock) {
      expect(entry.gallery).toContain(entry.image);
    }
  });

  it("has non-empty required text fields", () => {
    for (const entry of livestock) {
      expect(entry.name.trim().length).toBeGreaterThan(0);
      expect(entry.description.trim().length).toBeGreaterThan(0);
      expect(entry.imageAlt.trim().length).toBeGreaterThan(0);
    }
  });
});
