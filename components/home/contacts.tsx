import {
  address,
  city,
  streetAddress,
  botName,
  botUrl,
  managerName,
  managerUrl,
  vkName,
  vkMessageUrl,
  schedule,
  formatWorkingHours,
  mapUrls,
} from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { FadeIn } from "./fade-in";

export function Contacts() {
  return (
    <section
      id="contacts"
      className="py-24 px-4 sm:px-6"
      aria-labelledby="contacts-heading"
    >
      <FadeIn className="max-w-5xl">
        <SectionHeading
          id="contacts-heading"
          label="Контакты"
          title="Где нас найти"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {/* Info */}
          <div className="bg-ink-900/60 border border-ink-800/50 rounded-2xl p-8 space-y-8">
            {/* Address */}
            <div>
              <div className="text-primary-400 text-xs font-semibold uppercase tracking-wider mb-3">
                📍 Адрес
              </div>
              <address className="not-italic text-ink-200 leading-relaxed">
                <strong className="text-white">{address}</strong>
                <br />
                На пересечении ул. М. Тореза и Изотова,
                <br />
                рядом с ТД Донбасс (Стройленд)
              </address>
            </div>

            <div>
              <div className="text-primary-400 text-xs font-semibold uppercase tracking-wider mb-3">
                Напишите нам
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { href: managerUrl, label: `Telegram — @${managerName}` },
                  { href: vkMessageUrl, label: `ВКонтакте — @${vkName}` },
                  { href: botUrl, label: `Бот для заказов — @${botName}` },
                ].map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div>
              <div className="text-primary-400 text-xs font-semibold uppercase tracking-wider mb-3">
                🕐 График работы
              </div>
              <ul className="space-y-2">
                {schedule.map((entry) => (
                  <li
                    key={entry.days}
                    className="flex flex-wrap gap-x-3 justify-between items-center text-sm"
                  >
                    <span className="text-ink-300">{entry.days}</span>
                    <span className="font-semibold text-white">
                      {formatWorkingHours(entry)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Note */}
            <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-4">
              <p className="text-primary-300 text-sm leading-relaxed">
                <strong>Удобное расположение:</strong> Центральный рынок
                Горловки — легко добраться на любом транспорте.
              </p>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-ink-900/60 border border-ink-800/50 rounded-2xl overflow-hidden relative min-h-64">
            <div className="absolute inset-0 bg-gradient-to-br from-ink-800 to-ink-950 flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-500/10 flex items-center justify-center text-3xl">
                📍
              </div>
              <div className="text-center">
                <p className="text-white font-semibold">{streetAddress}</p>
                <p className="text-ink-300 text-sm">{city}</p>
              </div>
              <a
                target="_blank"
                rel="noopener noreferrer"
                data-route="google"
                href={mapUrls.google}
                className="bg-primary-500 hover:bg-primary-400 text-ink-950 text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
              >
                Открыть в Google Картах
              </a>
              <a
                data-route="yandex"
                href={mapUrls.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 hover:underline"
              >
                Найти адрес на Яндекс Картах
              </a>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
