"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useI18n } from "@/i18n/I18nProvider";

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="text-xs font-semibold text-zinc-500">{label}</div>
      <div className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-950">
        {value}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useI18n();

  return (
    <div className="grid gap-8">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="text-xs font-semibold text-zinc-500">{t("app.welcome")}</div>
        <div className="mt-2 text-xl font-bold tracking-tight text-zinc-950">
          {user?.email ?? user?.uid}
        </div>
      </div>

      <div>
        <div className="text-sm font-bold text-zinc-900">{t("app.kpis.title")}</div>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <KpiCard label={t("app.kpis.dau")} value="—" />
          <KpiCard label={t("app.kpis.wau")} value="—" />
          <KpiCard label={t("app.kpis.mau")} value="—" />
        </div>
        <div className="mt-3 text-sm text-zinc-600">
          Hook these to PostHog dashboards (DAU/WAU/MAU, retention, funnels) in your Phase 1–2
          analytics setup.
        </div>
      </div>
    </div>
  );
}

