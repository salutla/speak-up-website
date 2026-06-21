"use client";

import { useDictionary } from "@/context/DictionaryProvider";
import SectionHeading from "./SectionHeading";

export default function Included() {
  const { dict } = useDictionary();
  const inc = dict.included;

  return (
    <section className="bg-brand-50/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={inc.eyebrow} title={inc.title} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {inc.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{item.icon}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    "badge" in item && item.badge === "bonus"
                      ? "bg-accent-500/15 text-accent-600"
                      : "bg-brand-100 text-brand-700"
                  }`}
                >
                  {"badge" in item && item.badge === "bonus"
                    ? inc.badgeBonus
                    : inc.badgeIncluded}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
