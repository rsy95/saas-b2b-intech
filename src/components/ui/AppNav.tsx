"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useAuth } from "@/components/auth/AuthProvider";
import { useI18n } from "@/i18n/I18nProvider";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={`rounded-md px-3 py-2 text-sm font-semibold ${
        active ? "bg-zinc-900 text-white" : "text-zinc-700 hover:text-zinc-900"
      }`}
    >
      {label}
    </Link>
  );
}

export function AppNav() {
  const { t } = useI18n();
  const { user, logOut } = useAuth();

  return (
    <div className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm font-extrabold tracking-tight text-zinc-950">
            AssetOps
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            <NavLink href="/app" label={t("nav.dashboard")} />
            <NavLink href="/app/assets" label={t("nav.assets")} />
            <NavLink href="/app/settings" label={t("nav.settings")} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          {user ? (
            <button
              type="button"
              onClick={() => void logOut()}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              {t("nav.logout")}
            </button>
          ) : (
            <Link
              href="/auth/login"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              {t("nav.login")}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

