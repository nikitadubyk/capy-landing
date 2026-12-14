import Link from "next/link";
import { services } from "./catalog";
import { SectionHeading } from "./section-heading";
import { FadeIn } from "./fade-in";

export function Services() {
  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6"
      aria-labelledby="services-heading"
    >
      <FadeIn className="max-w-6xl">
        <SectionHeading
          id="services-heading"
          label="Что мы делаем"
          title="Наши услуги"
          description="Широкий спектр услуг для частных лиц и бизнеса по доступным ценам."
          className="mb-16"
        />

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          role="list"
        >
          {services.map((s) => (
            <li
              key={s.title}
              className="service-card group bg-ink-900/60 border border-ink-800/50 hover:border-primary-500/30 rounded-2xl p-6 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-ink-800 flex items-center justify-center text-2xl mb-4 group-hover:bg-primary-500/10 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">
                {s.title}
              </h3>
              <p className="text-ink-300 text-sm leading-relaxed">{s.desc}</p>
              <Link
                href={s.link.href}
                className="mt-auto pt-4 text-sm font-medium text-primary-400 hover:underline"
              >
                {s.link.label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link className="text-primary-400 hover:underline" href="/blog">
            Все статьи о печати и фотографии →
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
