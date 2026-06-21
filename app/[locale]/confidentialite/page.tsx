import Link from "next/link";
import { notFound } from "next/navigation";
import { fmt } from "@/lib/format";
import { getDictionary, isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/config";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  return {
    title: fmt(dict.privacy.metaTitle, { brand: dict.site.brand }),
    description: dict.privacy.metaDescription,
  };
}

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-8">
    <h2 className="text-xl font-bold text-ink">{title}</h2>
    <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">{children}</div>
  </section>
);

export default async function ConfidentialitePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const locale = raw;
  const dict = getDictionary(locale);
  const p = dict.privacy;
  const vars = { brand: dict.site.brand, phone: siteConfig.phoneDisplay };

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href={localizedPath(locale)}
        className="text-sm font-medium text-brand-600 hover:text-brand-800"
      >
        {p.back}
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-ink">{p.title}</h1>
      <p className="mt-3 text-sm text-slate-500">{p.updated}</p>
      <p className="mt-2 text-sm text-slate-600">{fmt(p.intro, vars)}</p>

      {p.sections.map((section) => (
        <Block key={section.title} title={section.title}>
          <p>{fmt(section.body, vars)}</p>
        </Block>
      ))}

      <p className="mt-10 text-xs text-slate-400">{p.disclaimer}</p>
    </main>
  );
}
