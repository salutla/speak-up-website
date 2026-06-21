"use client";

import { useDictionary } from "@/context/DictionaryProvider";

export default function Guarantee() {
  const { dict } = useDictionary();
  const g = dict.guarantee;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-5">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-8 text-center text-white shadow-xl sm:p-12">
          <div className="absolute -end-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
              🛡️
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight">{g.headline}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">{g.promise}</p>
            <p className="mt-3 text-base leading-relaxed text-white/80">{g.condition}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
