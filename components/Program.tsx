"use client";

import { useDictionary } from "@/context/DictionaryProvider";
import SectionHeading from "./SectionHeading";

export default function Program() {
  const { dict } = useDictionary();
  const p = dict.program;

  return (
    <section id="programme" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {p.items.map((step, i) => (
            <div
              key={step.week}
              className="relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/60 p-6"
            >
              <span className="absolute end-4 top-3 text-5xl font-extrabold text-brand-100">
                {i + 1}
              </span>
              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-wide text-brand-600">
                  {step.week}
                </span>
                <div className="mt-3 text-3xl">{step.icon}</div>
                <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
