"use client";

import { usePathname } from "next/navigation";
import { getLocaleLabel, locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();

  const switchPath = (locale: Locale) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/") || `/${locale}`;
  };

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 p-0.5"
      role="group"
      aria-label="Language"
    >
      {locales.map((locale) => (
        <a
          key={locale}
          href={switchPath(locale)}
          className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
            locale === current
              ? "bg-brand-600 text-white"
              : "text-slate-500 hover:text-brand-700"
          }`}
          aria-current={locale === current ? "true" : undefined}
        >
          {getLocaleLabel(locale)}
        </a>
      ))}
    </div>
  );
}
