"use client";

import { useState } from "react";
import { underwriteDeal } from "@/lib/services/deal-service";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { SectionCard } from "@/components/common/section-card";

export function UnderwritingStudio() {
  const [assetClass, setAssetClass] = useState<"residential" | "commercial">("residential");
  const [units, setUnits] = useState(96);
  const [squareFeet, setSquareFeet] = useState(72000);
  const [averageRent, setAverageRent] = useState(1625);
  const [cam, setCam] = useState(6.2);
  const [vacancyRate, setVacancyRate] = useState(0.06);
  const [operatingExpenseRatio, setOperatingExpenseRatio] = useState(0.38);
  const [debtRate, setDebtRate] = useState(0.066);
  const [debtYield, setDebtYield] = useState(0.7);

  const result = underwriteDeal({
    assetClass,
    units,
    squareFeet,
    averageRent,
    cam,
    vacancyRate,
    operatingExpenseRatio,
    debtRate,
    debtYield,
  });

  return (
    <SectionCard
      eyebrow="Deal engine"
      title="Underwriting studio"
      description="Model residential and commercial assumptions in one place, then carry the outputs directly into operating benchmarks and lender readiness."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Asset class</span>
            <select value={assetClass} onChange={(event) => setAssetClass(event.target.value as "residential" | "commercial")} className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none">
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
            </select>
          </label>
          {assetClass === "residential" ? (
            <label className="space-y-2 text-sm text-slate-300">
              <span>Units</span>
              <input value={units} onChange={(event) => setUnits(Number(event.target.value))} type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
            </label>
          ) : (
            <label className="space-y-2 text-sm text-slate-300">
              <span>Square feet</span>
              <input value={squareFeet} onChange={(event) => setSquareFeet(Number(event.target.value))} type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
            </label>
          )}
          <label className="space-y-2 text-sm text-slate-300">
            <span>{assetClass === "residential" ? "Average monthly rent" : "Base rent per square foot"}</span>
            <input value={averageRent} onChange={(event) => setAverageRent(Number(event.target.value))} type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
          </label>
          {assetClass === "commercial" ? (
            <label className="space-y-2 text-sm text-slate-300">
              <span>CAM recovery per square foot</span>
              <input value={cam} onChange={(event) => setCam(Number(event.target.value))} type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
            </label>
          ) : (
            <label className="space-y-2 text-sm text-slate-300">
              <span>Vacancy rate</span>
              <input value={vacancyRate} onChange={(event) => setVacancyRate(Number(event.target.value))} step="0.01" type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
            </label>
          )}
          <label className="space-y-2 text-sm text-slate-300">
            <span>Operating expense ratio</span>
            <input value={operatingExpenseRatio} onChange={(event) => setOperatingExpenseRatio(Number(event.target.value))} step="0.01" type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Debt rate</span>
            <input value={debtRate} onChange={(event) => setDebtRate(Number(event.target.value))} step="0.001" type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Debt yield factor</span>
            <input value={debtYield} onChange={(event) => setDebtYield(Number(event.target.value))} step="0.01" type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
          </label>
          {assetClass === "commercial" ? (
            <label className="space-y-2 text-sm text-slate-300">
              <span>Vacancy rate</span>
              <input value={vacancyRate} onChange={(event) => setVacancyRate(Number(event.target.value))} step="0.01" type="number" className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none" />
            </label>
          ) : null}
        </div>
        <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/8 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">Modeled outputs</p>
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-sm text-slate-400">Projected NOI</p>
              <p className="text-3xl font-semibold text-white">{formatCurrency(result.noi)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Cap rate</p>
              <p className="text-3xl font-semibold text-white">{formatPercent(result.capRate, 2)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">DSCR</p>
              <p className="text-3xl font-semibold text-white">{result.dscr.toFixed(2)}x</p>
            </div>
          </div>
          <div className="mt-6 space-y-3 rounded-[20px] border border-white/10 bg-slate-950/60 p-4">
            {result.sensitivity.map((scenario) => (
              <div key={scenario.label} className="flex items-center justify-between text-sm text-slate-300">
                <span>{scenario.label}</span>
                <span>{formatCurrency(scenario.noi)} / {scenario.dscr.toFixed(2)}x</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
