import { botUrl, streetAndHouse } from "@/lib/site";
import { FadeIn } from "./fade-in";

export function AppSection() {
  return (
    <section
      id="app"
      className="py-24 px-4 sm:px-6"
      aria-labelledby="app-heading"
    >
      <FadeIn className="max-w-5xl">
        <div className="relative bg-gradient-to-br from-primary-900/40 via-ink-900 to-ink-900 border border-primary-500/20 rounded-3xl p-8 sm:p-12 overflow-hidden amber-glow">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-3 py-1 mb-6">
                <span className="text-primary-400 text-sm">
                  📱 Заказ в Telegram
                </span>
              </div>
              <h2
                id="app-heading"
                className="text-3xl sm:text-4xl font-bold text-white mb-5 leading-tight"
              >
                Закажите печать
                <br />
                <span className="text-primary-400">заранее с телефона</span>
              </h2>
              <p className="text-ink-300 mb-6 leading-relaxed">
                {`Отправьте файлы в Telegram-бот и выберите удобное время получения заказа на ${streetAndHouse}.`}
              </p>
              <ul className="space-y-3 text-sm text-ink-300">
                {[
                  "Выберите нужное время получения",
                  "Загрузите файлы прямо из телефона",
                  "Придите и заберите — всё готово",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 text-xs flex-shrink-0">
                      ✓
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={botUrl}
                  className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-ink-950 font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
                >
                  Заказать →
                </a>
              </div>
            </div>

            {/* Phone mockup */}
            <div className="flex justify-center">
              <div className="relative w-48 h-80 bg-ink-800 rounded-[2.5rem] border-4 border-ink-700 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 to-ink-900" />
                <div className="relative z-10 text-center px-4">
                  <div className="text-5xl mb-3">🖨️</div>
                  <div className="text-white font-semibold text-sm">
                    КопиЦентр
                  </div>
                  <div className="text-ink-300 text-xs mt-1">Заказ печати</div>
                </div>
                {/* Notch */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-ink-950 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
