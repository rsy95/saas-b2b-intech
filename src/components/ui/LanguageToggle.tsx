"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { usePostHog } from "@/components/analytics/PostHogProvider";

export function LanguageToggle() {
  const { locale, setLocale } = useI18n();
  const { client } = usePostHog();

  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 text-sm">
      <button
        type="button"
        onClick={() => {
          setLocale("en");
          client?.capture("language_changed", { locale: "en" });
        }}
        className={`rounded-md px-2 py-1 font-semibold ${
          locale === "en" ? "bg-zinc-900 text-white" : "text-zinc-700 hover:text-zinc-900"
        }`}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => {
          setLocale("fr");
          client?.capture("language_changed", { locale: "fr" });
        }}
        className={`rounded-md px-2 py-1 font-semibold ${
          locale === "fr" ? "bg-zinc-900 text-white" : "text-zinc-700 hover:text-zinc-900"
        }`}
        aria-pressed={locale === "fr"}
      >
        FR
      </button>
    </div>
  );
}

