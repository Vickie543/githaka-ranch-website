"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { livestock } from "@/data/livestock";

const photos = livestock.flatMap((item) =>
  item.gallery.map((src) => ({ src, alt: `${item.name} at Githaka Ranch` }))
);

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow bg-secondary-700">
            <span className="ear-tag-hole" />
            Gallery
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold text-primary-900 sm:text-4xl">
            Life on the Ranch
          </h2>
        </div>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {photos.map((photo, idx) => (
            <button
              key={photo.src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative block w-full overflow-hidden rounded-xl focus-visible:ring-4 focus-visible:ring-accent"
              aria-label={`View larger image: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={400}
                height={500}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X size={24} />
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft size={28} />
          </button>
          <div className="relative h-[70vh] w-full max-w-3xl">
            <Image
              src={photos[activeIndex].src}
              alt={photos[activeIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
