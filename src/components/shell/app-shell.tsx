import Link from "next/link";
import type { ReactNode } from "react";
import { Building2, CircleDollarSign, FileStack, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import type { DemoUser, UserRole } from "@/lib/types";
import { sectionsByRole } from "@/lib/auth";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/portfolio", label: "Portfolio", key: "portfolio", icon: LayoutDashboard },
  { href: "/deals", label: "Deals", key: "deals", icon: CircleDollarSign },
  { href: "/assets", label: "Assets", key: "assets", icon: Building2 },
  { href: "/investors", label: "Investors", key: "investors", icon: Users },
  { href: "/documents", label: "Documents", key: "documents", icon: FileStack },
  { href: "/lender-ready", label: "Lender-Ready", key: "lender-ready", icon: ShieldCheck },
] as const;

type AppShellProps = {
  user: DemoUser;
  role: UserRole;
  currentPath: string;
  children: ReactNode;
};

export function AppShell({ user, role, currentPath, children }: AppShellProps) {
  const allowed = new Set(sectionsByRole[role]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.22),transparent_30%),radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_30%),#060b12] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 lg:px-6">
        <aside className="hidden w-72 shrink-0 rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,10,16,0.92),rgba(7,10,16,0.72))] p-6 lg:flex lg:flex-col">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Trionfo Property OS</p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">Operations → Intelligence → Capital</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">Capital-grade real estate operations across residential and commercial assets.</p>
          </div>
          <nav className="mt-8 space-y-2">
            {nav.filter((item) => allowed.has(item.key)).map((item) => {
              const Icon = item.icon;
              const active = currentPath.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition",
                    active
                      ? "border-cyan-400/30 bg-cyan-400/12 text-white"
                      : "border-transparent bg-white/[0.03] text-slate-300 hover:border-white/10 hover:bg-white/[0.05]",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Demo account</p>
            <p className="mt-2 font-semibold text-white">{user.name}</p>
            <p className="text-sm text-slate-400">{user.email}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-amber-200">{role.replace(/-/g, " ")}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["admin", "asset-manager", "investor", "lender-viewer"] as UserRole[]).map((roleOption) => (
                <a
                  key={roleOption}
                  href={`${currentPath}?as=${roleOption}`}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
                >
                  {roleOption}
                </a>
              ))}
            </div>
          </div>
        </aside>
        <main className="min-w-0 flex-1 rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,12,19,0.92),rgba(6,10,16,0.88))] p-5 shadow-[0_32px_120px_rgba(0,0,0,0.42)] lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
