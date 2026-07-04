export interface PriceTier {
  label: string;
  price: number;
  priceLabel: string;
}

export interface Livestock {
  slug: string;
  name: string;
  category: "cattle" | "dairy" | "heifer" | "sheep" | "goat";
  description: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  pricing: PriceTier[];
  features?: string[];
  badge?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactFormValues {
  fullName: string;
  phone: string;
  county: string;
  livestockInterest: string;
  message: string;
}
