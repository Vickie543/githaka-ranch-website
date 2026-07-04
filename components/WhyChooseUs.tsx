"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  Award,
  Wallet,
  Stethoscope,
  Headset,
  Truck,
} from "lucide-react";

const FEATURES = [
  {
    icon: HeartPulse,
    title: "Healthy Livestock",
    body: "Every animal is raised on open pasture with proper nutrition and care.",
  },
  {
    icon: Award,
    title: "Quality Breeding Stock",
    body: "Sahiwal, Girolando, Doper, and Boer bloodlines selected for strong genetics.",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    body: "Fair, transparent pricing for small-scale and commercial farmers alike.",
  },
  {
    icon: Stethoscope,
    title: "Veterinary Monitored",
    body: "Regular vet checks and vaccinations before any animal is sold.",
  },
  {
    icon: Headset,
    title: "Friendly Support",
    body: "Reach our team directly by call or WhatsApp — no call centers.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    body: "We arrange delivery to farms across Kenya's counties.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">
            <span className="ear-tag-hole" />
            Why Githaka Ranch
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold text-primary-900 sm:text-4xl">
            Built on Trust Since 1998
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group rounded-2xl border border-primary-100 bg-cream p-7 transition hover:-translate-y-1 hover:shadow-card"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-800 text-white transition group-hover:bg-accent group-hover:text-primary-950">
                <feature.icon size={22} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-primary-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-light">
                {feature.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
