import { assets } from "@/lib/demo-data";
import { average } from "@/lib/utils";
import type { Asset, AssetClass } from "@/lib/types";

export function getAssets(filters?: {
  assetClass?: AssetClass | "all";
  market?: string;
  stage?: string;
}) {
  return assets.filter((asset) => {
    const matchesClass = !filters?.assetClass || filters.assetClass === "all" || asset.assetClass === filters.assetClass;
    const matchesMarket = !filters?.market || asset.market === filters.market;
    const matchesStage = !filters?.stage || asset.stage === filters.stage;

    return matchesClass && matchesMarket && matchesStage;
  });
}

export function getAssetById(assetId: string) {
  return assets.find((asset) => asset.id === assetId);
}

export function getPortfolioSnapshot(activeAssets: Asset[]) {
  const monthlyNoi = activeAssets.reduce((sum, asset) => sum + asset.currentNoi / 12, 0);
  const occupancy = average(activeAssets.map((asset) => asset.occupancyRate));
  const rentRollStrength = average(activeAssets.map((asset) => asset.rentRollStrength));
  const capexExposure = activeAssets.reduce(
    (sum, asset) => sum + asset.capex.reduce((assetSum, item) => assetSum + (item.budget - item.committed), 0),
    0,
  );
  const delinquency = average(activeAssets.map((asset) => asset.delinquencyRate ?? 0));
  const turnover = average(activeAssets.map((asset) => asset.turnoverRate ?? 0));
  const leaseRisk = average(activeAssets.map((asset) => asset.leaseRiskScore ?? 0));

  return {
    monthlyNoi,
    occupancy,
    rentRollStrength,
    capexExposure,
    delinquency,
    turnover,
    leaseRisk,
  };
}

export function getRiskFlags(asset: Asset) {
  const flags: string[] = [];
  const latest = asset.noiSeries[asset.noiSeries.length - 1]?.noi ?? 0;
  const previous = asset.noiSeries[asset.noiSeries.length - 2]?.noi ?? latest;

  if (latest < previous) {
    flags.push("NOI down month-over-month");
  }
  if (asset.occupancyRate < 0.92) {
    flags.push("Occupancy below institutional threshold");
  }
  if ((asset.leaseRiskScore ?? 0) > 60) {
    flags.push("Lease cliff emerging within 18 months");
  }
  if ((asset.delinquencyRate ?? 0) > 0.02) {
    flags.push("Delinquency pressure above target");
  }
  const openCapex = asset.capex.reduce((sum, item) => sum + (item.budget - item.committed), 0);
  if (openCapex > 250000) {
    flags.push("Capex pipeline requires lender narrative");
  }

  return flags;
}

export function getAssetScore(asset: Asset) {
  const noiTrend = asset.noiSeries.length > 1
    ? (asset.noiSeries[asset.noiSeries.length - 1].noi - asset.noiSeries[0].noi) / asset.noiSeries[0].noi
    : 0;
  const occupancyScore = asset.occupancyRate * 35;
  const rentRollScore = (asset.rentRollStrength / 100) * 25;
  const noiScore = Math.min(Math.max(noiTrend * 100, 0), 20);
  const riskPenalty = ((asset.leaseRiskScore ?? 20) / 100) * 10 + ((asset.delinquencyRate ?? 0) * 100) * 2;

  return Math.max(0, Math.round(occupancyScore + rentRollScore + noiScore + 20 - riskPenalty));
}

export function getNoiTrendDirection(asset: Asset) {
  const first = asset.noiSeries[0]?.noi ?? 0;
  const last = asset.noiSeries[asset.noiSeries.length - 1]?.noi ?? 0;
  if (last > first) {
    return "up";
  }
  if (last < first) {
    return "down";
  }
  return "flat";
}
