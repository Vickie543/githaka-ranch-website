import Image from "next/image";
import { MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-primary-950 py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <span className="section-eyebrow bg-accent text-primary-950">
            <span className="ear-tag-hole" />
            About Us
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
            Raising Healthy Livestock Since {"1998"}
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/85">
            Githaka Ranch is committed to raising healthy livestock and
            supplying quality breeding stock to farmers across Kenya. We
            prioritize animal health, responsible breeding, and customer
            satisfaction. Whether you are starting a farm or expanding your
            herd, we provide trusted livestock at competitive prices.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-white/70">
            <MapPin size={16} className="text-accent" aria-hidden />
            {SITE_CONFIG.location.line}
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-wide text-white/60">
                Since
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-accent">
                1998
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-white/60">
                Breeds
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-accent">
                6
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-white/60">
                Delivery
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-accent">
                Countrywide
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative h-80 overflow-hidden rounded-2xl shadow-tag lg:h-[420px]">
          <Image
            src="/images/sahiwal-2.jpg"
            alt="Sahiwal cow and calf at Githaka Ranch"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
