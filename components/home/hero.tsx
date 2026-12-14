import { streetAndHouse } from "@/lib/site";
import { WorkingHoursBadge } from "./working-hours-badge";

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Главный экран"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-ink-950" />
      <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950 to-primary-950/40" />
      {/* Decorative circle */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary-500/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-primary-600/8 blur-3xl" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#f17015 1px, transparent 1px), linear-gradient(90deg, #f17015 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        <WorkingHoursBadge />

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Копицентр в&nbsp;Горловке <br />
          <span className="text-primary-400">на Центральном рынке</span>
        </h1>

        <p className="text-ink-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          {`Ул. ${streetAndHouse}. Печатаем документы с телефона, делаем ксерокопии, фото на документы и визитки.`}
        </p>

        <div className="w-full flex flex-col sm:flex-row gap-4 justify-center items-center px-4 sm:px-0">
          <a
            href="#services"
            className="block w-full sm:w-auto text-center bg-primary-500 hover:bg-primary-400 text-ink-950 font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-500/20 hover:-translate-y-0.5"
          >
            Наши услуги
          </a>
          <a
            href="#contacts"
            className="block w-full sm:w-auto text-center border border-ink-600 hover:border-primary-500 text-ink-200 hover:text-primary-400 font-semibold px-8 py-3.5 rounded-xl transition-all"
          >
            Как нас найти
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: "2+", label: "Года работы" },
            { value: "30+", label: "Видов услуг" },
            { value: "1000+", label: "Клиентов в месяц" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-primary-400">{value}</div>
              <div className="text-ink-300 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
