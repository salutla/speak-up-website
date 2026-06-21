import type { Dictionary } from "@/messages/fr";
import { dictionary as fr } from "@/messages/fr";
import { dictionary as en } from "@/messages/en";
import { dictionary as ar } from "@/messages/ar";

export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { fr, en, ar };

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getLocaleDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getLocaleLabel(locale: Locale): string {
  const labels: Record<Locale, string> = { fr: "FR", en: "EN", ar: "AR" };
  return labels[locale];
}

export function getNumberLocale(locale: Locale): string {
  const map: Record<Locale, string> = { fr: "fr-FR", en: "en-US", ar: "ar-MA" };
  return map[locale];
}

export function localizedPath(locale: Locale, path = ""): string {
  const suffix = path.startsWith("/") ? path : path ? `/${path}` : "";
  return `/${locale}${suffix}`;
}
