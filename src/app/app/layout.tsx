import { RequireAuth } from "@/components/auth/RequireAuth";
import { AppNav } from "@/components/ui/AppNav";
import { Shell } from "@/components/ui/Shell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <RequireAuth>
        <AppNav />
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </RequireAuth>
    </Shell>
  );
}

