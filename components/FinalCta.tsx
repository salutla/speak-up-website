"use client";

import { seats, siteConfig } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { fmt } from "@/lib/format";
import CtaButton from "./CtaButton";
import { questionLink } from "@/lib/whatsapp";

export default function FinalCta() {
  const { locale, dict } = useDictionary();
  const f = dict.finalCta;
  const totalSeats = seats.fr + seats.en;

  return (
    <section className="bg-brand-gradient py-20 text-white">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          {f.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-white/90">
          {fmt(f.subtitle, { seats: totalSeats, month: dict.dates.month })}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton variant="primary" className="w-full sm:w-auto">
            {f.ctaPrimary}
          </CtaButton>
          <a
            href={questionLink(locale, dict)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            {f.ctaSecondary}
          </a>
        </div>
        <p className="mt-5 text-sm text-white/75">
          {fmt(f.footnote, { phone: siteConfig.phoneDisplay })}
        </p>
      </div>
    </section>
  );
}
