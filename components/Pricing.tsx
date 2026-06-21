"use client";

import { pricing } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { fmt } from "@/lib/format";
import { getNumberLocale } from "@/lib/i18n";
import CtaButton from "./CtaButton";
import SectionHeading from "./SectionHeading";

export default function Pricing() {
  const { locale, dict } = useDictionary();
  const p = dict.pricing;
  const numLocale = getNumberLocale(locale);

  const rowVars = {
    installment: pricing.installment,
    firstSession: dict.dates.firstSession,
    cancellationDeadline: dict.dates.cancellationDeadline,
  };

  return (
    <section id="tarif" className="scroll-mt-20 bg-brand-50/60 py-20">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} />

        <div className="mt-10 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-100">
          <div className="bg-brand-gradient px-8 py-8 text-center text-white">
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">
              {p.launchBadge}
            </span>
            <div className="mt-4 flex items-end justify-center gap-2">
              <span className="text-5xl font-extrabold">
                {pricing.earlyBird.toLocaleString(numLocale)}
              </span>
              <span className="mb-1 text-2xl font-bold">{pricing.currency}</span>
            </div>
            <p className="mt-2 text-sm text-white/85">
              {fmt(p.validUntil, {
                deadline: dict.dates.earlyBirdLabel,
                regular: pricing.regular.toLocaleString(numLocale),
                currency: pricing.currency,
              })}
            </p>
          </div>

          <div className="px-8 py-8">
            <p className="rounded-xl bg-accent-400/15 px-4 py-3 text-center text-sm font-semibold text-accent-600">
              {fmt(p.anchor, { anchor: pricing.privateLessonsAnchor })}
            </p>

            <ul className="mt-6 space-y-3">
              {p.rows.map((row) => (
                <li key={row.text} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="text-base">{row.icon}</span>
                  <span>{fmt(row.text, rowVars)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 text-center">
              <CtaButton variant="primary" className="w-full sm:w-auto">
                {p.cta}
              </CtaButton>
              <p className="mt-4 text-xs text-slate-500">
                {fmt(p.footnote, { timezone: dict.site.timezoneLabel })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
