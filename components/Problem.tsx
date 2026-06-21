"use client";

import { useDictionary } from "@/context/DictionaryProvider";
import SectionHeading from "./SectionHeading";

export default function Problem() {
  const { dict } = useDictionary();
  const p = dict.problem;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6 transition-shadow hover:shadow-md"
            >
              <div className="text-3xl">{item.icon}</div>
              <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
