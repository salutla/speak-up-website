"use client";

import { useDictionary } from "@/context/DictionaryProvider";
import SectionHeading from "./SectionHeading";

export default function ForWho() {
  const { dict } = useDictionary();
  const f = dict.forWho;

  return (
    <section className="bg-brand-50/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {f.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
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
