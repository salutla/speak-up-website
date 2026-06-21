"use client";

import Image from "next/image";
import { pricing } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { fmt } from "@/lib/format";
import { getNumberLocale } from "@/lib/i18n";
import CtaButton from "./CtaButton";

export default function Hero() {
  const { locale, dict } = useDictionary();
  const { site, hero, stats } = dict;

  return (
    <section id="top" className="relative overflow-hidden bg-brand-gradient text-white">
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:pt-20">

        {/* Two-column layout on desktop */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Left: text + CTAs */}
          <div className="text-center lg:text-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium ring-1 ring-white/25">
              {site.timezoneLabel} · {dict.dates.month} · {site.limitedSeats}
            </span>

            <h1 className="mx-auto mt-6 max-w-xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:mx-0 lg:text-6xl">
              {hero.title}
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-balance text-lg text-white/90 lg:mx-0">
              {hero.subtitleBefore}{" "}
              <strong className="font-semibold text-white">{hero.ageRange}</strong>
              {hero.subtitleAfter}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <CtaButton variant="primary" className="w-full sm:w-auto">
                {hero.ctaPrimary}
              </CtaButton>
              <a
                href="#programme"
                className="w-full rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                {hero.ctaSecondary}
              </a>
            </div>

            <p className="mt-5 text-sm font-medium text-accent-400">
              {fmt(hero.earlyBirdLine, {
                price: pricing.earlyBird.toLocaleString(getNumberLocale(locale)),
                currency: pricing.currency,
                deadline: dict.dates.earlyBirdLabel,
                firstSession: dict.dates.firstSession,
              })}
            </p>
          </div>

          {/* Right: photo collage — desktop only (flex, fixed height) */}
          <div className="hidden h-[460px] gap-3 lg:flex">
            {/* Tall left photo */}
            <div className="relative flex-1 overflow-hidden rounded-3xl shadow-2xl ring-2 ring-white/20">
              <Image
                src="/hero-1.jpg"
                alt="Enfant qui apprend en ligne avec un casque"
                fill
                sizes="(max-width: 1280px) 200px, 280px"
                className="object-cover"
                priority
              />
            </div>
            {/* Two stacked right photos */}
            <div className="flex flex-1 flex-col gap-3">
              <div className="relative flex-1 overflow-hidden rounded-3xl shadow-xl ring-2 ring-white/20">
                <Image
                  src="/hero-3.jpg"
                  alt="Mère et enfant en cours vidéo"
                  fill
                  sizes="(max-width: 1280px) 200px, 260px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative flex-1 overflow-hidden rounded-3xl shadow-xl ring-2 ring-white/20">
                <Image
                  src="/hero-2.jpg"
                  alt="Garçon concentré devant son ordinateur"
                  fill
                  sizes="(max-width: 1280px) 200px, 260px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mobile: single photo with aspect ratio */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-2 ring-white/20 lg:hidden">
            <Image
              src="/hero-1.jpg"
              alt="Enfant qui apprend en ligne"
              fill
              sizes="100vw"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        {/* Stats bar — full width below both columns */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/20 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-brand-700/40 px-4 py-5 backdrop-blur-sm">
              <div className="text-2xl font-extrabold sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs text-white/80">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Photo credit (required by Unsplash license) */}
        <p className="mt-3 text-end text-[10px] text-white/30">
          Photos: Unsplash (Kelly Sikkema, CDC)
        </p>
      </div>
    </section>
  );
}
