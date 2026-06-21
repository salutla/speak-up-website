import type { Metadata } from "next";
import {
  getDictionary,
  getLocaleDir,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import { plusJakartaSans, tajawal } from "@/lib/fonts";
import { DictionaryProvider } from "@/context/DictionaryProvider";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  const ogLocale =
    locale === "fr" ? "fr_MA" : locale === "ar" ? "ar_MA" : "en_US";

  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: [...dict.meta.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: "/fr",
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      url: `${siteConfig.url}/${locale}`,
      siteName: dict.site.brand,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: "/og.svg",
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.svg"],
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const dir = getLocaleDir(locale);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${plusJakartaSans.variable} ${tajawal.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-ink">
        <DictionaryProvider locale={locale} dict={dict}>
          {children}
        </DictionaryProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </body>
    </html>
  );
}
