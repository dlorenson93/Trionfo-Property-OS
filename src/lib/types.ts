export type UserRole = "admin" | "asset-manager" | "investor" | "lender-viewer";

export type AssetClass = "residential" | "commercial";
export type AssetStage = "pipeline" | "stabilizing" | "stabilized" | "refinance";
export type DealStage = "lead" | "underwriting" | "loi" | "diligence" | "closing" | "converted";

export type Organization = {
  id: string;
  name: string;
};

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type Deal = {
  id: string;
  name: string;
  market: string;
  assetClass: AssetClass;
  stage: DealStage;
  askingPrice: number;
  assumptions: {
    units?: number;
    squareFeet?: number;
    averageRent?: number;
    cam?: number;
    vacancyRate: number;
    operatingExpenseRatio: number;
    debtRate: number;
    debtYield: number;
  };
  projectedNoi: number;
  projectedCapRate: number;
  projectedDscr: number;
  sensitivity: Array<{
    label: string;
    noi: number;
    dscr: number;
  }>;
  linkedAssetId?: string;
};

export type Lease = {
  id: string;
  tenantName: string;
  suite: string;
  annualRent: number;
  monthlyRent: number;
  camRecovery?: number;
  escalationPct?: number;
  expirationDate: string;
  exposurePercent?: number;
};

export type RentRollEntry = {
  id: string;
  tenantName: string;
  unitOrSuite: string;
  monthlyRent: number;
  status: "occupied" | "notice" | "vacant";
  delinquent: boolean;
  leaseEnd?: string;
};

export type CapexItem = {
  id: string;
  title: string;
  category: string;
  status: "planned" | "committed" | "in-progress" | "complete";
  budget: number;
  committed: number;
  targetDate: string;
};

export type MaintenanceTicket = {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  status: "open" | "scheduled" | "closed";
  openedAt: string;
  resolvedAt?: string;
};

export type Vendor = {
  id: string;
  name: string;
  category: string;
  contactEmail: string;
};

export type ActivityItem = {
  id: string;
  label: string;
  timestamp: string;
  type: "deal" | "operations" | "capital" | "risk";
};

export type Asset = {
  id: string;
  name: string;
  market: string;
  assetClass: AssetClass;
  stage: AssetStage;
  address: string;
  acquisitionDate: string;
  purchasePrice: number;
  currentNoi: number;
  noiSeries: Array<{
    month: string;
    noi: number;
  }>;
  occupancyRate: number;
  rentRollStrength: number;
  delinquencyRate?: number;
  turnoverRate?: number;
  leaseRiskScore?: number;
  units?: number;
  squareFeet?: number;
  leases: Lease[];
  rentRoll: RentRollEntry[];
  capex: CapexItem[];
  maintenance: MaintenanceTicket[];
  vendors: Vendor[];
  activity: ActivityItem[];
};

export type InvestorAccount = {
  id: string;
  name: string;
  email: string;
  commitment: number;
  entityName: string;
  ownershipBasisPoints: number;
  assetIds: string[];
  distributions: Array<{
    quarter: string;
    amount: number;
  }>;
};

export type DocumentRecord = {
  id: string;
  title: string;
  category: string;
  assetId?: string;
  accessLevel: "internal" | "investor" | "lender";
  signedToken?: string;
  expiresAt?: string;
  body: string;
};

export type LenderPack = {
  id: string;
  assetId: string;
  generatedAt: string;
  qualityScore: number;
  dscrSnapshot: number;
  shareToken: string;
  tokenExpiresAt: string;
  complianceChecklist: Array<{
    label: string;
    complete: boolean;
  }>;
};

export type ImportKind = "rent-roll" | "lease" | "transactions";

export type ImportMapping = Record<string, string>;

export type ImportRowResult = {
  index: number;
  accepted: boolean;
  errors: string[];
  normalized: Record<string, string | number | boolean>;
};
