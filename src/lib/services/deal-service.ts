import { deals } from "@/lib/demo-data";
import type { AssetClass, Deal } from "@/lib/types";

export function getDeals(assetClass?: AssetClass | "all") {
  return deals.filter((deal) => !assetClass || assetClass === "all" || deal.assetClass === assetClass);
}

export function getDealById(dealId: string) {
  return deals.find((deal) => deal.id === dealId);
}

export function getPipelineCounts() {
  return deals.reduce<Record<string, number>>((counts, deal) => {
    counts[deal.stage] = (counts[deal.stage] ?? 0) + 1;
    return counts;
  }, {});
}

export function underwriteDeal(input: {
  assetClass: AssetClass;
  units?: number;
  squareFeet?: number;
  averageRent: number;
  cam?: number;
  vacancyRate: number;
  operatingExpenseRatio: number;
  debtRate: number;
  debtYield: number;
}) {
  const grossPotential = input.assetClass === "residential"
    ? (input.units ?? 0) * input.averageRent * 12
    : (input.squareFeet ?? 0) * input.averageRent + ((input.squareFeet ?? 0) * (input.cam ?? 0));
  const effectiveRevenue = grossPotential * (1 - input.vacancyRate);
  const operatingExpenses = effectiveRevenue * input.operatingExpenseRatio;
  const noi = effectiveRevenue - operatingExpenses;
  const loanAmount = noi / input.debtYield;
  const annualDebtService = loanAmount * input.debtRate;
  const dscr = annualDebtService === 0 ? 0 : noi / annualDebtService;
  const capRate = grossPotential === 0 ? 0 : noi / (grossPotential / 0.075);

  return {
    noi,
    dscr,
    capRate,
    sensitivity: [
      { label: "Base", noi, dscr },
      { label: "Vacancy +100bps", noi: noi * 0.97, dscr: dscr * 0.96 },
      { label: "Rent +3%", noi: noi * 1.03, dscr: dscr * 1.04 },
    ],
  };
}

export function getConvertedDeals(): Deal[] {
  return deals.filter((deal) => deal.stage === "converted" && deal.linkedAssetId);
}
