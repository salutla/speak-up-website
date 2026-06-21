"use client";

import { siteConfig } from "@/lib/config";
import { useDictionary } from "@/context/DictionaryProvider";
import { localizedPath } from "@/lib/i18n";
import { questionLink } from "@/lib/whatsapp";

export default function Footer() {
  const { locale, dict } = useDictionary();
  const f = dict.footer;

  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-start">
          <div>
            <div className="text-lg font-extrabold text-brand-700">{dict.site.brand}</div>
            <p className="mt-1 text-sm text-slate-500">{dict.site.tagline}</p>
          </div>

          <div className="flex flex-col items-center gap-3 text-sm md:items-end">
            <div className="flex items-center gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-brand-700"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-brand-700"
              >
                Facebook
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-brand-700"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a href={siteConfig.phoneHref} className="text-slate-500 hover:text-brand-700">
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={questionLink(locale, dict)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-brand-700"
              >
                {f.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {dict.site.brand}. {f.rights}
          </p>
          <a href={localizedPath(locale, "confidentialite")} className="hover:text-brand-700">
            {f.privacy}
          </a>
        </div>
      </div>
    </footer>
  );
}
