import { Landmark, Mail, TrendingUp } from "lucide-react";
import { MetricCard } from "@/components/common/metric-card";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { requireSectionAccess } from "@/lib/auth";
import { assets, investorAccounts } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

export default async function InvestorsPage() {
  await requireSectionAccess("investors");

  const totalCommitment = investorAccounts.reduce((sum, account) => sum + account.commitment, 0);
  const currentDistribution = investorAccounts.reduce((sum, account) => sum + (account.distributions.at(-1)?.amount ?? 0), 0);

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(24,39,30,0.88))] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Investor experience layer</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Institutional confidence, not investor theater.</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Investors receive a clean read-only surface with asset visibility, distribution history, and updates sourced directly from live operating performance.</p>
      </section>
      <div className="grid gap-4 xl:grid-cols-3">
        <MetricCard label="Committed capital" value={formatCurrency(totalCommitment)} delta="Across seeded investor accounts" icon={<Landmark className="h-5 w-5" />} />
        <MetricCard label="Latest quarter distributions" value={formatCurrency(currentDistribution)} delta="Manual MVP tracking reflected from operating performance" icon={<TrendingUp className="h-5 w-5" />} />
        <MetricCard label="Investor updates cadence" value="Monthly" delta="Documents and announcements flow through the vault" icon={<Mail className="h-5 w-5" />} />
      </div>
      <SectionCard eyebrow="Accounts" title="Read-only investor dashboard" description="Each investor sees only the assets mapped to their entity and commitment.">
        <div className="grid gap-4 xl:grid-cols-2">
          {investorAccounts.map((account) => {
            const mappedAssets = assets.filter((asset) => account.assetIds.includes(asset.id));
            return (
              <div key={account.id} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{account.entityName}</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">{account.name}</h2>
                    <p className="mt-1 text-sm text-slate-400">{account.email}</p>
                  </div>
                  <StatusPill label={`${(account.ownershipBasisPoints / 100).toFixed(2)}% owned`} tone="good" />
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-400">Commitment</p>
                    <p className="mt-1 font-semibold text-white">{formatCurrency(account.commitment)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Last distribution</p>
                    <p className="mt-1 font-semibold text-white">{formatCurrency(account.distributions.at(-1)?.amount ?? 0)}</p>
                  </div>
                </div>
                <div className="mt-5 rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-sm font-medium text-white">Visible assets</p>
                  <div className="mt-4 space-y-3 text-sm text-slate-300">
                    {mappedAssets.map((asset) => (
                      <div key={asset.id} className="flex items-center justify-between gap-4">
                        <span>{asset.name}</span>
                        <span>{formatCurrency(asset.currentNoi)} NOI</span>
                      </div>
                    ))}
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
