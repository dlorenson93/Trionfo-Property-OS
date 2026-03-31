import Link from "next/link";
import { ArrowUpRight, BadgeDollarSign, HardHat, Wrench } from "lucide-react";
import { CsvImportLab } from "@/components/import/csv-import-lab";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { requireSectionAccess } from "@/lib/auth";
import { getAssets, getRiskFlags } from "@/lib/services/portfolio-service";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default async function AssetsPage() {
  await requireSectionAccess("assets");
  const assetList = getAssets({ assetClass: "all" });

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(27,20,40,0.86))] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Asset operations layer</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Operations are structured inputs, not disconnected admin work.</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Rent roll ingestion, maintenance, turnover, lease abstraction, capex tracking, vendors, and activity all update the intelligence layer automatically.</p>
      </section>
      <SectionCard eyebrow="Asset records" title="Operating systems by asset" description="Residential turnover and commercial lease risk are treated as first-class operational signals.">
        <div className="grid gap-4 xl:grid-cols-2">
          {assetList.map((asset) => (
            <Link key={asset.id} href={`/assets/${asset.id}`} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-400/30 hover:bg-cyan-400/8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-semibold text-white">{asset.name}</h2>
                    <StatusPill label={asset.assetClass} tone={asset.assetClass === "residential" ? "good" : "warn"} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{asset.market} · {asset.address}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-cyan-200" />
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-4">
                <div>
                  <p className="text-sm text-slate-400">Current NOI</p>
                  <p className="mt-1 font-semibold text-white">{formatCurrency(asset.currentNoi)}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Occupancy</p>
                  <p className="mt-1 font-semibold text-white">{formatPercent(asset.occupancyRate)}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Capex pipeline</p>
                  <p className="mt-1 font-semibold text-white">{formatCurrency(asset.capex.reduce((sum, item) => sum + item.budget, 0))}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Open maintenance</p>
                  <p className="mt-1 font-semibold text-white">{asset.maintenance.filter((item) => item.status !== "closed").length}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {getRiskFlags(asset).map((flag) => (
                  <StatusPill key={flag} label={flag} tone="warn" />
                ))}
              </div>
            </Link>
          ))}
        </div>
      </SectionCard>
      <SectionCard eyebrow="Shared controls" title="Capex, maintenance, and vendors" description="Shared operational controls create capital-grade transparency across both asset classes.">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
            <BadgeDollarSign className="h-5 w-5 text-cyan-200" />
            <p className="mt-4 text-lg font-semibold text-white">Capex tracker</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Budgets, committed dollars, and target dates remain visible to operations, investors, and lenders.</p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
            <Wrench className="h-5 w-5 text-cyan-200" />
            <p className="mt-4 text-lg font-semibold text-white">Maintenance signal</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Turns, repairs, and service patterns become operating intelligence rather than buried tickets.</p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
            <HardHat className="h-5 w-5 text-cyan-200" />
            <p className="mt-4 text-lg font-semibold text-white">Vendor control</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">One directory for counterparties driving capex and day-to-day execution.</p>
          </div>
        </div>
      </SectionCard>
      <CsvImportLab />
    </div>
  );
}
