"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.replace("/auth/login");
  }, [loading, router, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm font-semibold text-zinc-600">
        Loading…
      </div>
    );
  }

  if (!user) return null;
  return <>{children}</>;
}

