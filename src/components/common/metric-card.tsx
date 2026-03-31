import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string;
  delta?: string;
  tone?: "default" | "good" | "warn";
  detail?: string;
  icon?: ReactNode;
  className?: string;
};

export function MetricCard({ label, value, delta, tone = "default", detail, icon, className }: MetricCardProps) {
  return (
    <div className={cn("rounded-[24px] border border-white/10 bg-white/[0.04] p-5", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
        </div>
        {icon ? <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-200">{icon}</div> : null}
      </div>
      {delta ? (
        <p className={cn("mt-3 text-sm", tone === "good" ? "text-emerald-300" : tone === "warn" ? "text-amber-300" : "text-slate-300")}>
          {delta}
        </p>
      ) : null}
      {detail ? <p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p> : null}
    </div>
  );
}
