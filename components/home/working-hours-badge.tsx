import { schedule, formatWorkingHours } from "@/lib/site";

export function WorkingHoursBadge() {
  return (
    <dl
      aria-label="График работы"
      className="mx-auto mb-8 grid max-w-sm grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/10 bg-ink-900/80 py-3 sm:inline-flex sm:max-w-none sm:rounded-full"
    >
      {schedule.map((entry) => (
        <div
          key={entry.days}
          className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2 sm:px-5"
        >
          <dt className="text-xs font-semibold uppercase tracking-wider text-primary-400">
            <span aria-hidden="true">{entry.short}</span>
            <span className="sr-only">{entry.days}</span>
          </dt>
          <dd
            className={`whitespace-nowrap text-[13px] leading-5 tabular-nums min-[360px]:text-sm ${
              entry.opens ? "font-semibold text-white" : "text-ink-200"
            }`}
          >
            {formatWorkingHours(entry)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
