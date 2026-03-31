import Link from "next/link";
import { CheckCircle2, FileOutput, ShieldCheck, TimerReset } from "lucide-react";
import { ExportButton } from "@/components/lender/export-button";
import { MetricCard } from "@/components/common/metric-card";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { requireSectionAccess } from "@/lib/auth";
import { getLenderDashboardRows } from "@/lib/services/lender-service";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function LenderReadyPage() {
  await requireSectionAccess("lender-ready");
  const rows = getLenderDashboardRows();
  const qualityAverage = rows.reduce((sum, row) => sum + row.pack.qualityScore, 0) / rows.length;

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(14,37,25,0.88))] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Lender-ready mode</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Continuous refinance readiness, not a one-off scramble.</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Rent roll quality, NOI bridges, capex visibility, DSCR snapshots, lease ladders, compliance, and documents are kept current so lender review is one click away.</p>
      </section>
      <div className="grid gap-4 xl:grid-cols-3">
        <MetricCard label="Average pack quality" value={`${Math.round(qualityAverage)}/100`} delta="Driven by operating completeness" icon={<ShieldCheck className="h-5 w-5" />} />
        <MetricCard label="Live lender links" value={`${rows.length}`} delta="Time-limited and shareable" icon={<TimerReset className="h-5 w-5" />} />
        <MetricCard label="Pack exports" value="Instant" delta="Printable lender pack route ready on demand" icon={<FileOutput className="h-5 w-5" />} />
      </div>
      <SectionCard eyebrow="Dashboard" title="Active lender packs" description="This is the refinance surface: current metrics, risk context, compliance, docs, and export controls in one screen.">
        <div className="space-y-4">
          {rows.map((row) => {
            const openCapex = row.asset.capex.reduce((sum, item) => sum + (item.budget - item.committed), 0);
            return (
              <div key={row.pack.id} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-semibold text-white">{row.asset.name}</h2>
                      <StatusPill label={`${row.pack.qualityScore}/100 quality`} tone={row.pack.qualityScore > 89 ? "good" : "warn"} />
                    </div>
                    <p className="mt-2 text-sm text-slate-400">DSCR {row.pack.dscrSnapshot.toFixed(2)}x · expires {formatDate(row.pack.tokenExpiresAt)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/lender/${row.pack.shareToken}`} className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200">Open lender link</Link>
                    <ExportButton href={`/lender-pack/${row.asset.id}`} />
                  </div>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-3 xl:grid-cols-4">
                  <div>
                    <p className="text-sm text-slate-400">NOI</p>
                    <p className="mt-1 font-semibold text-white">{formatCurrency(row.asset.currentNoi)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Occupancy</p>
                    <p className="mt-1 font-semibold text-white">{(row.asset.occupancyRate * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Open capex</p>
                    <p className="mt-1 font-semibold text-white">{formatCurrency(openCapex)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Documents indexed</p>
                    <p className="mt-1 font-semibold text-white">{row.documents.length}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 xl:grid-cols-[1fr_0.9fr]">
                  <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-4">
                    <p className="text-sm font-medium text-white">Risk context</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {row.riskFlags.map((flag) => (
                        <StatusPill key={flag} label={flag} tone="warn" />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-slate-950/60 p-4">
                    <p className="text-sm font-medium text-white">Compliance checklist</p>
                    <div className="mt-4 space-y-3 text-sm text-slate-300">
                      {row.pack.complianceChecklist.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-4">
                          <span>{item.label}</span>
                          {item.complete ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <StatusPill label="Open" tone="warn" />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}
