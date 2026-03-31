import { notFound } from "next/navigation";
import { NoiLineChart } from "@/components/charts/noi-line-chart";
import { MetricCard } from "@/components/common/metric-card";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { requireSectionAccess } from "@/lib/auth";
import { getAssetById, getAssetScore, getRiskFlags } from "@/lib/services/portfolio-service";
import { formatCurrency, formatDate, formatPercent } from "@/lib/utils";

export default async function AssetDetailPage({ params }: { params: Promise<{ assetId: string }> }) {
  await requireSectionAccess("assets");
  const { assetId } = await params;
  const asset = getAssetById(assetId);

  if (!asset) {
    notFound();
  }

  const capexOpen = asset.capex.reduce((sum, item) => sum + (item.budget - item.committed), 0);

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(16,40,45,0.86))] p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-semibold tracking-tight text-white">{asset.name}</h1>
              <StatusPill label={asset.assetClass} tone={asset.assetClass === "residential" ? "good" : "warn"} />
              <StatusPill label={asset.stage} />
            </div>
            <p className="mt-4 text-base text-slate-300">{asset.address} · acquired {formatDate(asset.acquisitionDate)}</p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-slate-950/60 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Capital score</p>
            <p className="mt-2 text-4xl font-semibold text-white">{getAssetScore(asset)}</p>
          </div>
        </div>
      </section>
      <div className="grid gap-4 xl:grid-cols-4">
        <MetricCard label="NOI" value={formatCurrency(asset.currentNoi)} delta="Trailing annualized view" />
        <MetricCard label="Occupancy" value={formatPercent(asset.occupancyRate)} delta="Latest operating month" tone={asset.occupancyRate > 0.94 ? "good" : "warn"} />
        <MetricCard label="Rent roll strength" value={`${asset.rentRollStrength}/100`} delta="Field completeness and lease integrity" />
        <MetricCard label="Open capex" value={formatCurrency(capexOpen)} delta="Narrative impact on refinance timing" tone="warn" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard eyebrow="NOI" title="Monthly performance trend" description="The operating record needed for investor and lender confidence.">
          <NoiLineChart data={asset.noiSeries} />
        </SectionCard>
        <SectionCard eyebrow="Risk" title="Flags and readiness" description="Operational items most likely to affect cost of capital or refinance timing.">
          <div className="space-y-3">
            {getRiskFlags(asset).map((flag) => (
              <div key={flag} className="rounded-[20px] border border-amber-400/20 bg-amber-400/8 p-4 text-sm text-amber-100">{flag}</div>
            ))}
          </div>
        </SectionCard>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard eyebrow="Operations" title={asset.assetClass === "residential" ? "Rent roll and turnover" : "Lease ladder and tenant exposure"}>
          <div className="space-y-4">
            {asset.rentRoll.map((row) => (
              <div key={row.id} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">{row.tenantName}</p>
                    <p className="mt-1 text-slate-400">{row.unitOrSuite}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-white">{formatCurrency(row.monthlyRent * 12)}</p>
                    <p className="mt-1 text-slate-400">{row.status}</p>
                  </div>
                </div>
              </div>
            ))}
            {asset.leases.length ? (
              <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
                <p className="text-sm font-medium text-white">Commercial lease exposure</p>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  {asset.leases.map((lease) => (
                    <div key={lease.id} className="flex items-center justify-between gap-4">
                      <span>{lease.tenantName} · {formatDate(lease.expirationDate)}</span>
                      <span>{lease.exposurePercent}% exposure</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </SectionCard>
        <SectionCard eyebrow="Execution" title="Capex, maintenance, and vendor controls">
          <div className="space-y-4">
            {asset.capex.map((item) => (
              <div key={item.id} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-400">{item.category} · {item.status}</p>
                  </div>
                  <div className="text-right text-sm text-slate-300">
                    <p>{formatCurrency(item.budget)}</p>
                    <p className="mt-1 text-slate-400">Committed {formatCurrency(item.committed)}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm font-medium text-white">Activity feed</p>
              <div className="mt-4 space-y-3">
                {asset.activity.map((item) => (
                  <div key={item.id} className="text-sm text-slate-300">
                    <p>{item.label}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{formatDate(item.timestamp)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
