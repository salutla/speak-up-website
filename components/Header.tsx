"use client";

import { useDictionary } from "@/context/DictionaryProvider";
import { registerLink } from "@/lib/whatsapp";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const { locale, dict } = useDictionary();
  const { site, nav } = dict;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <a href="#top" className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-lg font-extrabold tracking-tight text-brand-700">
            {site.brand}
          </span>
          <span className="hidden truncate text-xs text-slate-500 sm:block">
            {site.trackSubtitle}
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#programme" className="hover:text-brand-700">{nav.programme}</a>
          <a href="#coach" className="hover:text-brand-700">{nav.coach}</a>
          <a href="#avis" className="hover:text-brand-700">{nav.reviews}</a>
          <a href="#tarif" className="hover:text-brand-700">{nav.pricing}</a>
          <a href="#faq" className="hover:text-brand-700">{nav.faq}</a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher current={locale} />
          <a
            href={registerLink(locale, dict)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            {nav.reserve}
          </a>
        </div>
      </div>
    </header>
  );
}
