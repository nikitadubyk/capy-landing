import Link from "next/link";
import {
  address,
  botUrl,
  hoursByDay,
  managerUrl,
  vkMessageUrl,
} from "@/lib/site";
import type { PostMeta } from "@/lib/blog";

const choices = {
  print: { href: botUrl, label: "Отправить файл в Telegram" },
  visit: { href: "/#contacts", label: "Как нас найти" },
  quote: { href: managerUrl, label: "Уточнить стоимость в Telegram" },
};

export function OrderPanel({
  action = "print",
}: {
  action?: PostMeta["action"];
}) {
  const primary = choices[action];
  const secondary = action === "visit" ? choices.quote : choices.visit;

  return (
    <aside className="my-10 rounded-2xl border border-primary-500/25 bg-ink-900 p-5 sm:p-7">
      <h2 className="text-xl font-bold text-white">{address}</h2>
      <p className="mt-1 text-ink-200">
        Центральный рынок, рядом с ТД «Донбасс»
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-ink-200">
        {hoursByDay.map((label) => (
          <span className="whitespace-nowrap" key={label}>
            {label}
          </span>
        ))}
      </p>
      <div className="mt-5 flex flex-col gap-3 text-sm font-semibold sm:flex-row sm:items-center">
        <a
          href={primary.href}
          className="rounded-xl bg-primary-500 px-4 py-3 text-center text-ink-950 hover:bg-primary-400"
        >
          {primary.label}
        </a>
        <a
          href={vkMessageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-ink-600 px-4 py-3 text-center text-ink-100 hover:border-primary-400 hover:text-primary-400"
        >
          Написать ВКонтакте
        </a>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
        <a href={secondary.href} className="text-primary-400 hover:underline">
          {secondary.label}
        </a>
        <Link href="/#services" className="text-ink-100 hover:underline">
          Все услуги
        </Link>
      </div>
    </aside>
  );
}
