"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Shell } from "@/components/ui/Shell";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useI18n } from "@/i18n/I18nProvider";

export default function SignupPage() {
  const router = useRouter();
  const { t } = useI18n();
  const { signUpWithEmail } = useAuth();

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <Shell>
      <div className="mx-auto max-w-md px-6 py-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-extrabold tracking-tight text-zinc-950">
            AssetOps
          </Link>
          <LanguageToggle />
        </div>

        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-xl font-extrabold tracking-tight text-zinc-950">
            {t("auth.signup")}
          </div>

          <form
            className="mt-6 grid gap-3"
            onSubmit={async (e) => {
              e.preventDefault();
              setSubmitting(true);
              setError(null);
              try {
                await signUpWithEmail({ email, password, companyName });
                router.replace("/app");
              } catch (err) {
                setError(err instanceof Error ? err.message : "Signup failed");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <label className="grid gap-1">
              <div className="text-xs font-semibold text-zinc-600">{t("auth.company")}</div>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="Acme Corp"
              />
            </label>
            <label className="grid gap-1">
              <div className="text-xs font-semibold text-zinc-600">{t("auth.email")}</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="name@company.com"
              />
            </label>
            <label className="grid gap-1">
              <div className="text-xs font-semibold text-zinc-600">{t("auth.password")}</div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
              />
            </label>

            {error ? (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60"
            >
              {submitting ? "…" : t("auth.signup")}
            </button>
          </form>

          <div className="mt-4 text-sm text-zinc-600">
            {t("auth.haveAccount")}{" "}
            <Link href="/auth/login" className="font-semibold text-zinc-900 hover:underline">
              {t("auth.signin")}
            </Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}

