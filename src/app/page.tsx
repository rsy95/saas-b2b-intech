"use client";

import Link from "next/link";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Shell } from "@/components/ui/Shell";
import { useI18n } from "@/i18n/I18nProvider";

export default function Home() {
  const { t } = useI18n();

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold tracking-tight">AssetOps</div>
          <LanguageToggle />
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950">
              {t("home.title")}
            </h1>
            <p className="mt-4 text-pretty text-lg leading-7 text-zinc-600">
              {t("home.subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/app"
                className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                {t("home.ctaPrimary")}
              </Link>
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                {t("home.ctaSecondary")}
              </Link>
              <Link
                href="/auth/login"
                className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-zinc-700 hover:text-zinc-900"
              >
                {t("nav.login")}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="grid gap-4">
              <div className="rounded-xl border border-zinc-200 p-4">
                <div className="text-xs font-semibold text-zinc-500">Built-in</div>
                <div className="mt-2 text-sm font-semibold text-zinc-900">
                  Authentication + analytics-ready
                </div>
                <div className="mt-1 text-sm text-zinc-600">
                  Firebase Auth and PostHog events for product KPIs and funnels.
                </div>
              </div>
              <div className="rounded-xl border border-zinc-200 p-4">
                <div className="text-xs font-semibold text-zinc-500">Domain</div>
                <div className="mt-2 text-sm font-semibold text-zinc-900">
                  Asset registry + locations
                </div>
                <div className="mt-1 text-sm text-zinc-600">
                  Quickly model assets by category, status, and site.
                </div>
              </div>
              <div className="rounded-xl border border-zinc-200 p-4">
                <div className="text-xs font-semibold text-zinc-500">International</div>
                <div className="mt-2 text-sm font-semibold text-zinc-900">English / French</div>
                <div className="mt-1 text-sm text-zinc-600">
                  Toggle language and persist it in the browser.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
