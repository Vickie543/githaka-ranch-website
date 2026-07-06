import Image from "next/image";
import { Phone, MessageCircle, Check, Truck } from "lucide-react";
import { Livestock } from "@/types";
import { telHref, whatsappHref } from "@/lib/utils";

export default function LivestockCard({
  item,
  reverse = false,
}: {
  item: Livestock;
  reverse?: boolean;
}) {
  return (
    <article
      id={item.slug}
      className="grid scroll-mt-24 gap-0 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-black/5 lg:grid-cols-2"
    >
      <div
        className={`relative min-h-[280px] lg:min-h-[420px] ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        {item.badge && (
          <span className="ear-tag absolute left-0 top-6 bg-accent py-1.5 pl-6 pr-4 text-xs font-bold uppercase tracking-wide text-primary-950 shadow-tag">
            <span className="ear-tag-hole" />
            {item.badge}
          </span>
        )}
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-primary-950/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-tag backdrop-blur-sm">
          <Truck size={13} aria-hidden />
          Nationwide Delivery Available
        </span>
      </div>

      <div className="flex flex-col justify-center gap-6 p-6 sm:p-10">
        <div>
          <h3 className="font-display text-2xl font-bold text-primary-800 sm:text-3xl">
            {item.name}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-light">
            {item.description}
          </p>
        </div>

        {item.features && (
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {item.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink">
                <Check size={16} className="mt-0.5 shrink-0 text-primary-600" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="overflow-hidden rounded-xl border border-secondary-200/70">
          <table className="w-full text-left text-sm">
            <caption className="bg-secondary-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary-700">
              Pricing
            </caption>
            <tbody>
              {item.pricing.map((tier, idx) => (
                <tr
                  key={tier.label}
                  className={idx % 2 === 0 ? "bg-white" : "bg-cream"}
                >
                  <td className="px-4 py-2.5 font-medium text-ink">
                    {tier.label}
                  </td>
                  <td className="px-4 py-2.5 text-right font-display font-semibold tabular-nums text-primary-800">
                    {tier.priceLabel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={telHref()}
            className="btn-call !bg-primary-700 hover:!bg-primary-800"
          >
            <Phone size={16} aria-hidden />
            Call Now
          </a>
          <a
            href={whatsappHref(
              `Hello Githaka Ranch, I'm interested in your ${item.name}.`
            )}
            className="btn-whatsapp"
          >
            <MessageCircle size={16} aria-hidden />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
