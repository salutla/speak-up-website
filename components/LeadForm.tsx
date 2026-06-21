"use client";

import { useState } from "react";
import { useDictionary } from "@/context/DictionaryProvider";
import { leadLink } from "@/lib/whatsapp";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

export default function LeadForm() {
  const { locale, dict } = useDictionary();
  const f = dict.leadForm;
  const [childName, setChildName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [lang, setLang] = useState<"fr" | "en" | "">("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = leadLink(locale, dict, { childName, age, city, lang });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="inscription" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-2xl px-5">
        <div className="rounded-3xl border border-slate-100 bg-slate-50/60 p-8 shadow-sm sm:p-10">
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {f.title}
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">{f.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="childName" className="mb-1.5 block text-sm font-medium text-slate-700">
                  {f.childName}
                </label>
                <input
                  id="childName"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={f.childNamePlaceholder}
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="age" className="mb-1.5 block text-sm font-medium text-slate-700">
                  {f.age}
                </label>
                <input
                  id="age"
                  type="number"
                  min={8}
                  max={16}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={f.agePlaceholder}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-slate-700">
                {f.city}
              </label>
              <input
                id="city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={f.cityPlaceholder}
                className={inputClass}
                required
              />
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                {f.preferredLang}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "fr" as const, label: f.langFr },
                  { id: "en" as const, label: f.langEn },
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setLang(opt.id)}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      lang === opt.id
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
              </svg>
              {f.submit}
            </button>
            <p className="text-center text-xs text-slate-400">{f.privacyNote}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
