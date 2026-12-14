import { storeItemsWithIcons } from "./catalog";
import { SectionHeading } from "./section-heading";
import { FadeIn } from "./fade-in";

export function StoreSection() {
  return (
    <section
      id="store"
      className="py-24 px-4 sm:px-6 bg-ink-900/20"
      aria-labelledby="store-heading"
    >
      <FadeIn className="max-w-5xl">
        <SectionHeading
          id="store-heading"
          label="Магазин"
          title="Всегда в наличии"
          description="Помимо услуг, у нас всегда есть широкий ассортимент канцелярских товаров."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {storeItemsWithIcons.map((item) => (
            <div
              key={item.label}
              className="bg-ink-800/50 border border-ink-700/40 hover:border-primary-500/30 rounded-2xl p-5 text-center transition-all hover:-translate-y-1 cursor-default"
            >
              <div className="flex justify-center mb-3">{item.icon}</div>
              <p className="text-ink-200 text-sm font-medium leading-tight">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
