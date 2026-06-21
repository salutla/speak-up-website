import type { Dictionary, Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { fmt } from "@/lib/format";

type LeadDetails = {
  childName?: string;
  age?: string;
  city?: string;
  lang?: "fr" | "en" | "";
};

const campLangLabel = (dict: Dictionary, lang?: string) => {
  if (lang === "fr") return dict.whatsapp.langFr;
  if (lang === "en") return dict.whatsapp.langEn;
  return dict.whatsapp.langUndefined;
};

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function registerLink(locale: Locale, dict: Dictionary) {
  return buildWhatsAppLink(
    fmt(dict.whatsapp.register, {
      brand: dict.site.brand,
      month: dict.dates.month,
    }),
  );
}

export function leadLink(locale: Locale, dict: Dictionary, details: LeadDetails) {
  const message = [
    fmt(dict.whatsapp.greeting, { brand: dict.site.brand }),
    dict.whatsapp.leadIntro,
    `• ${dict.whatsapp.leadName} : ${details.childName || "—"}`,
    `• ${dict.whatsapp.leadAge} : ${details.age || "—"}`,
    `• ${dict.whatsapp.leadCity} : ${details.city || "—"}`,
    `• ${dict.whatsapp.leadLang} : ${campLangLabel(dict, details.lang)}`,
    "",
    dict.whatsapp.leadConfirm,
  ].join("\n");
  return buildWhatsAppLink(message);
}

export function questionLink(locale: Locale, dict: Dictionary) {
  return buildWhatsAppLink(fmt(dict.whatsapp.question, { brand: dict.site.brand }));
}

export function trackLink(
  dict: Dictionary,
  trackName: string,
  langLabel: string,
) {
  return buildWhatsAppLink(
    fmt(dict.tracks.whatsappIntro, { trackName, lang: langLabel }),
  );
}
