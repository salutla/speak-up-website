"use client";

import { dates, pricing, seats } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { fmt } from "@/lib/format";
import { getNumberLocale } from "@/lib/i18n";
import { useCountdown } from "@/lib/useCountdown";

const Unit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex min-w-[56px] flex-col items-center rounded-xl bg-white px-2.5 py-2 shadow-sm ring-1 ring-slate-100 sm:min-w-[64px] sm:px-3">
    <span className="text-xl font-extrabold tabular-nums text-brand-700 sm:text-2xl">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-[10px] uppercase tracking-wide text-slate-500 sm:text-[11px]">
      {label}
    </span>
  </div>
);

export default function Countdown() {
  const { locale, dict } = useDictionary();
  const t = useCountdown(dates.earlyBirdDeadline);
  const totalSeats = seats.fr + seats.en;
  const c = dict.countdown;
  const numLocale = getNumberLocale(locale);

  return (
    <section
      className="sticky top-14 z-30 border-b border-accent-400/25 bg-accent-400/20 shadow-sm backdrop-blur-md"
      aria-label={c.label}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-3 text-center sm:flex-row sm:justify-between sm:gap-6 sm:px-5 sm:py-3.5 sm:text-start">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-accent-600 sm:text-sm">
            {c.label}
          </p>
          <p className="mt-0.5 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5 sm:justify-start">
            <span className="text-base font-bold text-ink sm:text-lg">
              {pricing.earlyBird.toLocaleString(numLocale)} {pricing.currency}
            </span>
            <span className="text-sm font-semibold text-ink/80">
              {fmt(c.until, { deadline: dict.dates.earlyBirdLabel })}
            </span>
            <span className="text-sm font-medium text-slate-500 line-through">
              {pricing.regular.toLocaleString(numLocale)} {pricing.currency}
            </span>
          </p>
          <p className="mt-0.5 text-xs font-semibold text-brand-700 sm:text-sm">
            {fmt(c.seatsLeft, { total: totalSeats, fr: seats.fr, en: seats.en })}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2" aria-live="polite">
          {t && !t.isOver ? (
            <>
              <Unit value={t.days} label={c.days} />
              <Unit value={t.hours} label={c.hours} />
              <Unit value={t.minutes} label={c.minutes} />
              <Unit value={t.seconds} label={c.seconds} />
            </>
          ) : (
            <div className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-slate-100 sm:text-sm">
              {t?.isOver ? c.expired : c.loading}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
