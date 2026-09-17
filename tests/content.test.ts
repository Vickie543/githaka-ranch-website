import { describe, it, expect } from "vitest";
import { faqs } from "@/data/faq";
import { testimonials } from "@/data/testimonials";

describe("faqs data integrity", () => {
  it("is a non-empty array", () => {
    expect(faqs.length).toBeGreaterThan(0);
  });

  it("has non-empty questions and answers", () => {
    for (const faq of faqs) {
      expect(faq.question.trim().length).toBeGreaterThan(0);
      expect(faq.answer.trim().length).toBeGreaterThan(0);
    }
  });

  it("has unique questions", () => {
    const questions = faqs.map((f) => f.question);
    expect(new Set(questions).size).toBe(questions.length);
  });
});

describe("testimonials data integrity", () => {
  it("is a non-empty array", () => {
    expect(testimonials.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = testimonials.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has ratings between 1 and 5 inclusive", () => {
    for (const t of testimonials) {
      expect(t.rating).toBeGreaterThanOrEqual(1);
      expect(t.rating).toBeLessThanOrEqual(5);
      expect(Number.isInteger(t.rating)).toBe(true);
    }
  });

  it("has non-empty quotes and authors", () => {
    for (const t of testimonials) {
      expect(t.quote.trim().length).toBeGreaterThan(0);
      expect(t.author.trim().length).toBeGreaterThan(0);
    }
  });
});
