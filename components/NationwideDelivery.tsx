"use client";

import { motion } from "framer-motion";
import { MessageCircle, Truck, ShieldCheck, HeartPulse, MapPinned } from "lucide-react";
import { whatsappHref } from "@/lib/utils";

const DELIVERY_FEATURES = [
  {
    emoji: "🇰🇪",
    icon: Truck,
    title: "Delivery available across Kenya",
    body: "We coordinate transport to every county, from Nairobi to the coast and beyond.",
  },
  {
    emoji: "🚛",
    icon: ShieldCheck,
    title: "Safe livestock transportation",
    body: "Professional handling and secure transport designed for animal welfare.",
  },
  {
    emoji: "🐄",
    icon: HeartPulse,
    title: "Healthy animals guaranteed",
    body: "Every animal is checked before dispatch to arrive healthy and stress-free.",
  },
  {
    emoji: "💬",
    icon: MessageCircle,
    title: "WhatsApp delivery updates",
    body: "Stay informed with real-time updates on your animal's journey to you.",
  },
  {
    emoji: "📍",
    icon: MapPinned,
    title: "Delivery arrangements after purchase",
    body: "Once your order is confirmed, we handle all logistics to your location.",
  },
];

export default function NationwideDelivery() {
  return (
    <section className="bg-primary-950 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow bg-accent text-primary-950">
            <span className="ear-tag-hole" />
            Nationwide Delivery
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
            We Deliver Healthy Livestock to Your Farm
          </h2>
          <p className="mt-4 text-white/80">
            We offer safe and reliable nationwide livestock delivery across
            all counties in Kenya. Once your order is confirmed, we
            coordinate professional livestock transportation to ensure your
            animals arrive healthy and in excellent condition.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {DELIVERY_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-2xl text-primary-950">
                <span aria-hidden>{feature.emoji}</span>
              </span>
              <h3 className="mt-5 font-display text-base font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {feature.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={whatsappHref(
              "Hello Githaka Ranch, I'd like to request livestock delivery."
            )}
            className="btn-whatsapp"
          >
            <MessageCircle size={18} aria-hidden />
            Request Delivery
          </a>
        </div>
      </div>
    </section>
  );
}
