"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "./hooks";
export function DashboardGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter(); const me = useMe();
  useEffect(() => { if (me.isError) router.replace("/login"); }, [me.isError, router]);
  if (me.isPending) return <div className="grid min-h-screen place-items-center text-sm text-zinc-500">Loading your workspace…</div>;
  if (!me.data) return null;
  return <>{children}</>;
}
