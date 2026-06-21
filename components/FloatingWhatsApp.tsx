"use client";

import { pricing } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { fmt } from "@/lib/format";
import { getNumberLocale } from "@/lib/i18n";
import { registerLink, questionLink } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  const { locale, dict } = useDictionary();
  const f = dict.floating;

  return (
    <>
      <a
        href={questionLink(locale, dict)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={f.ariaLabel}
        className="fixed bottom-20 end-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
        </svg>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            <div className="text-sm font-bold text-ink">
              {pricing.earlyBird.toLocaleString(getNumberLocale(locale))} {pricing.currency}
            </div>
            <div className="text-[11px] text-slate-500">
              {fmt(f.until, { deadline: dict.dates.earlyBirdLabel })}
            </div>
          </div>
          <a
            href={registerLink(locale, dict)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full bg-accent-500 px-5 py-3 text-center text-sm font-semibold text-ink active:scale-[0.98]"
          >
            {f.stickyCta}
          </a>
        </div>
      </div>
    </>
  );
}
