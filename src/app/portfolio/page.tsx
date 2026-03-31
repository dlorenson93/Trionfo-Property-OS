import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Building2, CircleDollarSign, Home, Landmark } from "lucide-react";
import { MetricCard } from "@/components/common/metric-card";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { NoiLineChart } from "@/components/charts/noi-line-chart";
import { requireSectionAccess } from "@/lib/auth";
import { getAssets, getAssetScore, getNoiTrendDirection, getPortfolioSnapshot, getRiskFlags } from "@/lib/services/portfolio-service";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams?: Promise<{ assetClass?: "all" | "residential" | "commercial" }>;
}) {
  await requireSectionAccess("portfolio");
  const params = await searchParams;
  const assetClass = params?.assetClass ?? "all";
  const filteredAssets = getAssets({ assetClass });
  const snapshot = getPortfolioSnapshot(filteredAssets);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(13,28,40,0.88))] p-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Portfolio intelligence core</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Continuous capital readiness across the portfolio.</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
            Operating data is normalized into capital intelligence: live NOI, occupancy, rent roll quality, capex exposure, lease cliffs, and risk scoring.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "residential", "commercial"] as const).map((option) => (
            <Link
              key={option}
              href={`/portfolio?assetClass=${option}`}
              className={`rounded-full border px-4 py-2 text-sm ${assetClass === option ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-100" : "border-white/10 bg-white/5 text-slate-300"}`}
            >
              {option}
            </Link>
          ))}
        </div>
      </section>
      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard label="Monthly NOI" value={formatCurrency(snapshot.monthlyNoi)} delta="Updated from latest operational feeds" icon={<CircleDollarSign className="h-5 w-5" />} />
        <MetricCard label="Occupancy" value={formatPercent(snapshot.occupancy)} delta="Weighted across active assets" tone={snapshot.occupancy > 0.94 ? "good" : "warn"} icon={<Home className="h-5 w-5" />} />
        <MetricCard label="Capex exposure" value={formatCurrency(snapshot.capexExposure)} delta="Uncommitted spend still in flight" tone="warn" icon={<Building2 className="h-5 w-5" />} />
        <MetricCard label="Lease risk / delinquency" value={assetClass === "commercial" ? `${Math.round(snapshot.leaseRisk)}` : formatPercent(snapshot.delinquency)} delta={assetClass === "commercial" ? "Commercial lease cliff monitor" : "Residential cash collection pressure"} icon={<Landmark className="h-5 w-5" />} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard eyebrow="NOI trend" title="Portfolio momentum" description="Each month of operations compounds into a clearer refinance story.">
          <NoiLineChart data={filteredAssets.flatMap((asset) => asset.noiSeries.map((point) => ({ month: `${asset.name.split(" ")[0]} ${point.month}`, noi: point.noi })))} />
        </SectionCard>
        <SectionCard eyebrow="Risk feed" title="Flags requiring capital attention" description="Machine-readable issues surfaced directly from operating events.">
          <div className="space-y-3">
            {filteredAssets.flatMap((asset) => getRiskFlags(asset).map((flag) => ({ asset: asset.name, flag }))).map((item) => (
              <div key={`${item.asset}-${item.flag}`} className="rounded-[22px] border border-amber-400/20 bg-amber-400/8 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-300" />
                  <div>
                    <p className="font-medium text-white">{item.asset}</p>
                    <p className="mt-1 text-sm text-amber-100">{item.flag}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <SectionCard eyebrow="Asset scoring" title="Institutional health map" description="A simple weighted model converts raw operating metrics into a capital-useful health score.">
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredAssets.map((asset) => {
            const score = getAssetScore(asset);
            const trend = getNoiTrendDirection(asset);
            return (
              <Link key={asset.id} href={`/assets/${asset.id}`} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-400/30 hover:bg-cyan-400/8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-semibold text-white">{asset.name}</h2>
                      <StatusPill label={asset.assetClass} tone={asset.assetClass === "commercial" ? "warn" : "good"} />
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{asset.market} · {asset.stage}</p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-slate-950/60 px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Asset score</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{score}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-4">
                  <div>
                    <p className="text-sm text-slate-400">NOI</p>
                    <p className="mt-1 font-semibold text-white">{formatCurrency(asset.currentNoi)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Occupancy</p>
                    <p className="mt-1 font-semibold text-white">{formatPercent(asset.occupancyRate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Rent roll strength</p>
                    <p className="mt-1 font-semibold text-white">{asset.rentRollStrength}/100</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Trend</p>
                    <p className="mt-1 inline-flex items-center gap-2 font-semibold text-white">{trend} <ArrowUpRight className={`h-4 w-4 ${trend === "down" ? "rotate-90 text-rose-300" : trend === "flat" ? "rotate-45 text-slate-400" : "text-emerald-300"}`} /></p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}
