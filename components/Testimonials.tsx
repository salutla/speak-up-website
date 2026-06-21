"use client";

import Image from "next/image";
import { testimonialAssets } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import SectionHeading from "./SectionHeading";

const Stars = () => (
  <div className="flex gap-0.5 text-accent-500" aria-label="5/5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
        <path d="m10 1.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.6 7.6l5.8-.8L10 1.5Z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  const { dict } = useDictionary();
  const t = dict.testimonials;

  return (
    <section id="avis" className="scroll-mt-20 bg-brand-50/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {t.items.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  ✓ {t.verified}
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                « {item.quote} »
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <Image
                  src={testimonialAssets.photo}
                  alt={item.name}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover ring-1 ring-slate-200"
                />
                <div>
                  <div className="text-sm font-bold text-ink">{item.name}</div>
                  <div className="text-xs text-slate-500">
                    {item.role}, {item.childAge} · {item.city} · {item.track}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <figure className="mx-auto mt-6 max-w-3xl rounded-2xl border border-slate-100 bg-white/70 p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {t.credentialLabel}
          </p>
          <blockquote className="mt-3 text-sm italic leading-relaxed text-slate-600">
            « {t.credential.quote} »
          </blockquote>
          <figcaption className="mt-3 text-xs font-medium text-slate-500">
            {t.credential.name} — {t.credential.role}, {t.credential.city}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
