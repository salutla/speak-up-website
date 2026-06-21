"use client";

import { useDictionary } from "@/context/DictionaryProvider";
import SectionHeading from "./SectionHeading";
import CtaButton from "./CtaButton";

const Check = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600">
    <path
      fillRule="evenodd"
      d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0l-3.5-3.5a1 1 0 1 1 1.4-1.4l2.8 2.79 6.8-6.79a1 1 0 0 1 1.4 0Z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Solution() {
  const { dict } = useDictionary();
  const s = dict.solution;

  return (
    <section className="bg-brand-50/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 sm:p-10">
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.points.map((point) => (
              <li key={point} className="flex gap-3 text-slate-700">
                <Check />
                <span className="text-sm leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <CtaButton variant="primary">{s.cta}</CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
