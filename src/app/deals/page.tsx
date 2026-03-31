import Link from "next/link";
import { ArrowRightLeft, Building2, Filter, Landmark } from "lucide-react";
import { PipelineChart } from "@/components/charts/pipeline-chart";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { UnderwritingStudio } from "@/components/deals/underwriting-studio";
import { requireSectionAccess } from "@/lib/auth";
import { getConvertedDeals, getDeals, getPipelineCounts } from "@/lib/services/deal-service";
import { formatCurrency, formatPercent } from "@/lib/utils";

const stageLabels = ["lead", "underwriting", "loi", "diligence", "closing", "converted"] as const;

export default async function DealsPage() {
  await requireSectionAccess("deals");
  const pipeline = getPipelineCounts();
  const dealList = getDeals();
  const converted = getConvertedDeals();

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(20,22,45,0.86))] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Deal engine</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Sourcing becomes a repeatable acquisition machine.</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
          Manual intake, stage control, and assumption-driven underwriting all feed the eventual operating benchmark once a deal converts into an asset.
        </p>
      </section>
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <SectionCard eyebrow="Pipeline" title="Deal flow by stage" description="Every deal stays in one controlled system from lead to conversion.">
          <PipelineChart data={stageLabels.map((stage) => ({ stage, count: pipeline[stage] ?? 0 }))} />
        </SectionCard>
        <SectionCard eyebrow="Closed loop proof" title="Deals that became operating assets" description="Underwriting outputs do not die in diligence. They become the opening benchmark for live portfolio tracking.">
          <div className="grid gap-4 md:grid-cols-2">
            {converted.map((deal) => (
              <div key={deal.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-2">
                  <StatusPill label={deal.assetClass} tone={deal.assetClass === "commercial" ? "warn" : "good"} />
                  <StatusPill label={deal.stage} />
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-white">{deal.name}</h2>
                <p className="mt-2 text-sm text-slate-400">{deal.market}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-slate-400">NOI</p>
                    <p className="mt-1 font-semibold text-white">{formatCurrency(deal.projectedNoi)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Cap rate</p>
                    <p className="mt-1 font-semibold text-white">{formatPercent(deal.projectedCapRate, 2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">DSCR</p>
                    <p className="mt-1 font-semibold text-white">{deal.projectedDscr.toFixed(2)}x</p>
                  </div>
                </div>
                {deal.linkedAssetId ? (
                  <Link href={`/assets/${deal.linkedAssetId}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200">
                    Open live asset record
                    <ArrowRightLeft className="h-4 w-4" />
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <UnderwritingStudio />
      <SectionCard eyebrow="Active pipeline" title="Current acquisition queue" description="Residential and commercial underwriting stay first-class without collapsing into a shared compromise model.">
        <div className="grid gap-4 xl:grid-cols-3">
          {dealList.map((deal) => (
            <div key={deal.id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center justify-between gap-3">
                <StatusPill label={deal.stage} />
                {deal.assetClass === "residential" ? <Building2 className="h-4 w-4 text-emerald-200" /> : <Landmark className="h-4 w-4 text-amber-200" />}
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-white">{deal.name}</h2>
              <p className="mt-2 text-sm text-slate-400">{deal.market}</p>
              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <div className="flex items-center justify-between"><span>Ask</span><span>{formatCurrency(deal.askingPrice)}</span></div>
                <div className="flex items-center justify-between"><span>Projected NOI</span><span>{formatCurrency(deal.projectedNoi)}</span></div>
                <div className="flex items-center justify-between"><span>Projected DSCR</span><span>{deal.projectedDscr.toFixed(2)}x</span></div>
              </div>
              <div className="mt-5 rounded-[20px] border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300">
                <p className="mb-3 inline-flex items-center gap-2 text-white"><Filter className="h-4 w-4" /> Sensitivity</p>
                {deal.sensitivity.map((scenario) => (
                  <div key={scenario.label} className="flex items-center justify-between py-1">
                    <span>{scenario.label}</span>
                    <span>{formatCurrency(scenario.noi)} / {scenario.dscr.toFixed(2)}x</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
