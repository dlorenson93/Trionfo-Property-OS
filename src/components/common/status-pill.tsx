import { cn } from "@/lib/utils";

type StatusPillProps = {
  label: string;
  tone?: "neutral" | "good" | "warn" | "alert";
};

const toneMap = {
  neutral: "border-white/10 bg-white/5 text-slate-200",
  good: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
  warn: "border-amber-400/20 bg-amber-400/10 text-amber-200",
  alert: "border-rose-400/20 bg-rose-400/10 text-rose-200",
};

export function StatusPill({ label, tone = "neutral" }: StatusPillProps) {
  return <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", toneMap[tone])}>{label}</span>;
}
