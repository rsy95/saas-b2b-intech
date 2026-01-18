"use client";

import { AuthProvider } from "@/components/auth/AuthProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import { PostHogProvider } from "@/components/analytics/PostHogProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <PostHogProvider>
        <AuthProvider>{children}</AuthProvider>
      </PostHogProvider>
    </I18nProvider>
  );
}

