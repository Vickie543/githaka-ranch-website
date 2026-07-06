import { Livestock } from "@/types";

export const livestock: Livestock[] = [
  {
    slug: "sahiwal-cattle",
    name: "Sahiwal Cattle",
    category: "cattle",
    description:
      "Healthy Sahiwal cattle suitable for dairy production and breeding.",
    image: "/images/sahiwal-1.jpg",
    imageAlt: "Sahiwal cow with calf grazing at Githaka Ranch",
    gallery: [
      "/images/sahiwal-1.jpg",
      "/images/sahiwal-2.jpg",
      "/images/sahiwal-herd.jpg",
      "/images/sahiwal-calves.jpg",
    ],
    pricing: [
      { label: "5 Months", price: 15000, priceLabel: "KSh 15,000" },
      { label: "7 Months", price: 25000, priceLabel: "KSh 25,000" },
      { label: "Mature", price: 65000, priceLabel: "KSh 65,000" },
      { label: "In Calf", price: 105000, priceLabel: "KSh 105,000" },
    ],
    badge: "Popular breed",
  },
  {
    slug: "dairy-cows",
    name: "Dairy Cows",
    category: "dairy",
    description:
      "Healthy, high-quality dairy cows raised for excellent milk production and breeding. Suitable for both small-scale and commercial dairy farming.",
    image: "/images/dairy-cow-1.jpg",
    imageAlt: "Dairy cow nursing calf at Githaka Ranch",
    gallery: ["/images/dairy-cow-1.jpg", "/images/dairy-cow-2.jpg"],
    pricing: [
      { label: "4–5 Months", price: 15000, priceLabel: "KSh 15,000" },
      { label: "5–6 Months", price: 20000, priceLabel: "KSh 20,000" },
      { label: "7–8 Months", price: 25000, priceLabel: "KSh 25,000" },
      { label: "Mature", price: 65000, priceLabel: "KSh 65,000" },
      {
        label: "In Calf",
        price: 105000,
        priceLabel: "KSh 105,000–200,000",
      },
    ],
    features: [
      "Healthy quality breeds",
      "Excellent milk production",
      "Veterinary monitored",
      "Suitable for breeding",
      "Commercial and family farming",
    ],
    badge: "Quality breeds available",
  },
  {
    slug: "girolando-heifers",
    name: "Girolando Breed Heifers",
    category: "heifer",
    description:
      "Premium dairy heifers with excellent milk production and breeding potential.",
    image: "/images/girolando-1.jpg",
    imageAlt: "Girolando heifer with calf at Githaka Ranch",
    gallery: ["/images/girolando-1.jpg"],
    pricing: [
      { label: "4–5 Months", price: 20000, priceLabel: "KSh 20,000" },
      { label: "7–8 Months", price: 40000, priceLabel: "KSh 40,000" },
      { label: "Mature", price: 80000, priceLabel: "KSh 80,000" },
      { label: "In Calf", price: 180000, priceLabel: "KSh 180,000" },
    ],
  },
  {
    slug: "doper-sheep",
    name: "Doper Sheep",
    category: "sheep",
    description: "Healthy Doper sheep raised under excellent farm management.",
    image: "/images/doper-1.jpg",
    imageAlt: "Doper sheep in the pasture at Githaka Ranch",
    gallery: ["/images/doper-1.jpg", "/images/doper-2.jpg"],
    pricing: [
      { label: "5 Months", price: 5000, priceLabel: "KSh 5,000" },
      { label: "8 Months", price: 8000, priceLabel: "KSh 8,000" },
      { label: "Mature", price: 12000, priceLabel: "KSh 12,000" },
    ],
  },
  {
    slug: "boer-goats",
    name: "Boer Goats",
    category: "goat",
    description: "Premium Boer goats ideal for meat production and breeding.",
    image: "/images/boer-goat-3.jpg",
    imageAlt: "Boer goat buck at Githaka Ranch",
    gallery: [
      "/images/boer-goat-3.jpg",
      "/images/boer-goat-1.jpg",
      "/images/boer-goat-2.jpg",
    ],
    pricing: [
      { label: "5 Months", price: 5500, priceLabel: "KSh 5,500" },
      { label: "7 Months", price: 9000, priceLabel: "KSh 9,000" },
      { label: "Mature Female", price: 15000, priceLabel: "KSh 15,000" },
      { label: "Mature Male", price: 15500, priceLabel: "KSh 15,500" },
      { label: "Ready to Serve", price: 18000, priceLabel: "KSh 18,000" },
    ],
  },
  {
    slug: "red-kalahari-goats",
    name: "Red Kalahari Goats",
    category: "goat",
    description:
      "Premium Red Kalahari goats known for their excellent meat quality, rapid growth, hardiness, and adaptability. Raised under proper veterinary care, these goats are ideal for breeding and commercial meat production.",
    image: "/images/red-kalahari-1.jpg",
    imageAlt: "Healthy Red Kalahari goat available for sale at Githaka Ranch",
    gallery: ["/images/red-kalahari-1.jpg"],
    pricing: [
      { label: "5 Months", price: 6500, priceLabel: "KSh 6,500" },
      { label: "7 Months", price: 9000, priceLabel: "KSh 9,000" },
      { label: "Mature Female", price: 15000, priceLabel: "KSh 15,000" },
      { label: "Mature Male", price: 18000, priceLabel: "KSh 18,000" },
      { label: "Ready to Serve", price: 17000, priceLabel: "KSh 17,000" },
    ],
    features: [
      "Premium Red Kalahari breed",
      "Fast-growing and hardy",
      "Excellent meat production",
      "Healthy and veterinary monitored",
      "Ideal for breeding and commercial farming",
      "Well-fed and properly managed",
    ],
  },
];

export function getLivestockBySlug(slug: string) {
  return livestock.find((item) => item.slug === slug);
}
