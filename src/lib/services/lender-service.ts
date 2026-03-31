import { assets, documents, lenderPacks } from "@/lib/demo-data";
import { getAssetById, getRiskFlags } from "@/lib/services/portfolio-service";

export function getLenderPackForAsset(assetId: string) {
  return lenderPacks.find((pack) => pack.assetId === assetId);
}

export function getLenderPackByToken(token: string) {
  return lenderPacks.find((pack) => pack.shareToken === token && new Date(pack.tokenExpiresAt) > new Date());
}

export function getLenderDashboardRows() {
  return lenderPacks.map((pack) => {
    const asset = getAssetById(pack.assetId);
    if (!asset) {
      return null;
    }

    return {
      pack,
      asset,
      riskFlags: getRiskFlags(asset),
      documents: documents.filter((document) => document.assetId === asset.id || document.accessLevel === "lender"),
    };
  }).filter((row): row is {
    pack: (typeof lenderPacks)[number];
    asset: NonNullable<ReturnType<typeof getAssetById>>;
    riskFlags: string[];
    documents: typeof documents;
  } => Boolean(row));
}

export function buildNoiBridge(assetId: string) {
  const asset = getAssetById(assetId);
  if (!asset) {
    return [];
  }

  const series = asset.noiSeries;
  return series.slice(1).map((point, index) => ({
    month: point.month,
    variance: point.noi - series[index].noi,
  }));
}

export function getLenderNarrative(assetId: string) {
  const asset = assets.find((entry) => entry.id === assetId);
  if (!asset) {
    return null;
  }

  const pack = getLenderPackForAsset(assetId);
  const bridge = buildNoiBridge(assetId);
  const openCapex = asset.capex.reduce((sum, item) => sum + (item.budget - item.committed), 0);

  return {
    asset,
    pack,
    bridge,
    openCapex,
    leaseLadder: asset.leases.map((lease) => ({
      tenant: lease.tenantName,
      expirationDate: lease.expirationDate,
      annualRent: lease.annualRent,
      exposurePercent: lease.exposurePercent ?? 0,
    })),
    documentIndex: documents.filter((document) => !document.assetId || document.assetId === assetId),
  };
}

export function getSignedDocument(documentId: string, token?: string | null) {
  const document = documents.find((entry) => entry.id === documentId);
  if (!document) {
    return null;
  }

  const protectedDoc = document.accessLevel !== "internal";
  if (protectedDoc) {
    if (!token || token !== document.signedToken) {
      return null;
    }
    if (document.expiresAt && new Date(document.expiresAt) < new Date()) {
      return null;
    }
  }

  return document;
}
