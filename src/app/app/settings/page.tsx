"use client";

import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useI18n } from "@/i18n/I18nProvider";
import { getFirebaseConfigStatus } from "@/lib/firebase";

export default function SettingsPage() {
  const { t } = useI18n();
  const status = getFirebaseConfigStatus();

  return (
    <div className="grid gap-6">
      <div>
        <div className="text-2xl font-extrabold tracking-tight text-zinc-950">
          {t("settings.title")}
        </div>
        <div className="mt-1 text-sm text-zinc-600">
          Firebase config source: <span className="font-semibold">{status.source}</span>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-bold text-zinc-900">{t("settings.language")}</div>
        <div className="mt-3">
          <LanguageToggle />
        </div>
      </div>

      {status.source !== "env" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          {t("settings.firebaseMissing")}
        </div>
      ) : null}
    </div>
  );
}

