"use client";

import { seats } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { fmt } from "@/lib/format";
import { trackLink } from "@/lib/whatsapp";
import SectionHeading from "./SectionHeading";

export default function LanguageTracks() {
  const { dict } = useDictionary();
  const t = dict.tracks;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {t.items.map((track) => {
            const placesLeft = seats[track.langKey];
            const link = trackLink(dict, track.name, track.langLabel);
            return (
              <div
                key={track.name}
                className="flex flex-col rounded-3xl border border-slate-100 bg-slate-50/60 p-8 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{track.flag}</span>
                  <h3 className="text-xl font-bold text-ink">{track.name}</h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{track.desc}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                    {fmt(t.seatsLeft, { count: placesLeft })}
                  </span>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {t.book}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
