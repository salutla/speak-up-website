"use client";

import Image from "next/image";
import { coachAssets } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";

export default function Coach() {
  const { dict } = useDictionary();
  const c = dict.coach;

  return (
    <section id="coach" className="scroll-mt-20 bg-brand-50/60 py-20">
      <div className="mx-auto max-w-5xl px-5">

        {/* Eyebrow above the card */}
        <p className="mb-6 text-center text-sm font-bold uppercase tracking-wide text-brand-600">
          {c.eyebrow}
        </p>

        <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-100">
          <div className="grid md:grid-cols-5">

            {/* Left panel — gradient, photo, name, credentials */}
            <div className="bg-brand-gradient flex flex-col items-center justify-center gap-6 px-8 py-10 text-white md:col-span-2">
              <div className="h-40 w-40 overflow-hidden rounded-full shadow-2xl ring-4 ring-white/30 sm:h-48 sm:w-48">
                <Image
                  src={coachAssets.photo}
                  alt={c.photoAlt}
                  width={192}
                  height={192}
                  sizes="192px"
                  className="h-full w-full object-cover"
                  priority
                />
              </div>

              <div className="text-center">
                <h2 className="text-2xl font-extrabold tracking-tight">{c.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{c.role}</p>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {c.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </div>

            {/* Right panel — bio + video */}
            <div className="flex flex-col gap-7 bg-white p-8 md:col-span-3 sm:p-10">
              <p className="text-base leading-relaxed text-slate-700">{c.bio}</p>

              {coachAssets.videoUrl ? (
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <div className="relative aspect-video">
                    <iframe
                      src={coachAssets.videoUrl}
                      title={c.videoPlaceholder}
                      className="absolute inset-0 h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : (
                <div className="flex aspect-video items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50 text-center text-sm font-medium text-brand-600">
                  {c.videoPlaceholder}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
