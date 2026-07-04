import { livestock } from "@/data/livestock";
import LivestockCard from "./LivestockCard";

export default function LivestockSection() {
  return (
    <section id="livestock" className="scroll-mt-20 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow bg-secondary-700">
            <span className="ear-tag-hole" />
            Our Livestock
          </span>
          <h2 className="mt-6 font-display text-3xl font-bold text-primary-900 sm:text-4xl">
            Quality Breeds, Ready for Your Farm
          </h2>
          <p className="mt-4 text-ink-light">
            Every animal is raised on our own pasture and monitored by a vet
            before it leaves the ranch.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-10">
          {livestock.map((item, idx) => (
            <LivestockCard key={item.slug} item={item} reverse={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
