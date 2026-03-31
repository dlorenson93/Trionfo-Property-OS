import type {
  Asset,
  Deal,
  DocumentRecord,
  InvestorAccount,
  LenderPack,
  Organization,
  DemoUser,
} from "@/lib/types";

export const organization: Organization = {
  id: "org-trionfo",
  name: "Trionfo Property OS",
};

export const demoUsers: DemoUser[] = [
  { id: "usr-admin", name: "Avery Stone", email: "admin@trionfo.demo", role: "admin" },
  { id: "usr-asset", name: "Jordan Ellis", email: "asset@trionfo.demo", role: "asset-manager" },
  { id: "usr-investor", name: "Morgan Lake", email: "investor@trionfo.demo", role: "investor" },
  { id: "usr-lender", name: "Taylor Reed", email: "lender@trionfo.demo", role: "lender-viewer" },
];

export const deals: Deal[] = [
  {
    id: "deal-redwood",
    name: "Redwood Residences",
    market: "Dallas, TX",
    assetClass: "residential",
    stage: "converted",
    askingPrice: 18200000,
    assumptions: {
      units: 124,
      averageRent: 1675,
      vacancyRate: 0.055,
      operatingExpenseRatio: 0.39,
      debtRate: 0.068,
      debtYield: 0.7,
    },
    projectedNoi: 1604000,
    projectedCapRate: 0.088,
    projectedDscr: 1.42,
    sensitivity: [
      { label: "Base", noi: 1604000, dscr: 1.42 },
      { label: "Downside", noi: 1492000, dscr: 1.28 },
      { label: "Upside", noi: 1689000, dscr: 1.5 },
    ],
    linkedAssetId: "asset-redwood",
  },
  {
    id: "deal-harbor",
    name: "Harbor Exchange",
    market: "Charlotte, NC",
    assetClass: "commercial",
    stage: "closing",
    askingPrice: 26400000,
    assumptions: {
      squareFeet: 96500,
      averageRent: 31,
      cam: 6.4,
      vacancyRate: 0.11,
      operatingExpenseRatio: 0.33,
      debtRate: 0.064,
      debtYield: 0.72,
    },
    projectedNoi: 2260000,
    projectedCapRate: 0.086,
    projectedDscr: 1.36,
    sensitivity: [
      { label: "Base", noi: 2260000, dscr: 1.36 },
      { label: "Lease Slip", noi: 2095000, dscr: 1.23 },
      { label: "Mark-to-Market", noi: 2418000, dscr: 1.47 },
    ],
  },
  {
    id: "deal-mesa",
    name: "Mesa Commons",
    market: "Phoenix, AZ",
    assetClass: "residential",
    stage: "underwriting",
    askingPrice: 12100000,
    assumptions: {
      units: 88,
      averageRent: 1510,
      vacancyRate: 0.072,
      operatingExpenseRatio: 0.41,
      debtRate: 0.069,
      debtYield: 0.68,
    },
    projectedNoi: 934000,
    projectedCapRate: 0.077,
    projectedDscr: 1.22,
    sensitivity: [
      { label: "Base", noi: 934000, dscr: 1.22 },
      { label: "Rent Dip", noi: 879000, dscr: 1.15 },
      { label: "Expense Control", noi: 981000, dscr: 1.28 },
    ],
  },
];

export const assets: Asset[] = [
  {
    id: "asset-redwood",
    name: "Redwood Residences",
    market: "Dallas, TX",
    assetClass: "residential",
    stage: "stabilized",
    address: "1818 Walnut Hill Ln, Dallas, TX",
    acquisitionDate: "2024-04-15",
    purchasePrice: 18200000,
    currentNoi: 1647000,
    noiSeries: [
      { month: "Nov", noi: 128000 },
      { month: "Dec", noi: 129500 },
      { month: "Jan", noi: 133000 },
      { month: "Feb", noi: 136500 },
      { month: "Mar", noi: 138800 },
      { month: "Apr", noi: 140250 },
    ],
    occupancyRate: 0.965,
    rentRollStrength: 88,
    delinquencyRate: 0.018,
    turnoverRate: 0.093,
    units: 124,
    leases: [],
    rentRoll: [
      { id: "rr-1", tenantName: "Unit 101", unitOrSuite: "101", monthlyRent: 1695, status: "occupied", delinquent: false, leaseEnd: "2026-08-01" },
      { id: "rr-2", tenantName: "Unit 214", unitOrSuite: "214", monthlyRent: 1710, status: "occupied", delinquent: false, leaseEnd: "2026-10-01" },
      { id: "rr-3", tenantName: "Unit 308", unitOrSuite: "308", monthlyRent: 1630, status: "notice", delinquent: false, leaseEnd: "2026-05-01" },
      { id: "rr-4", tenantName: "Unit 412", unitOrSuite: "412", monthlyRent: 0, status: "vacant", delinquent: false },
      { id: "rr-5", tenantName: "Unit 517", unitOrSuite: "517", monthlyRent: 1680, status: "occupied", delinquent: true, leaseEnd: "2026-07-01" }
    ],
    capex: [
      { id: "cx-1", title: "Clubhouse refresh", category: "Amenity", status: "in-progress", budget: 210000, committed: 172000, targetDate: "2026-06-15" },
      { id: "cx-2", title: "Roof replacements", category: "Structural", status: "planned", budget: 420000, committed: 110000, targetDate: "2026-09-01" }
    ],
    maintenance: [
      { id: "mt-1", title: "HVAC replacement", priority: "high", status: "scheduled", openedAt: "2026-03-10" },
      { id: "mt-2", title: "Turn prep unit 308", priority: "medium", status: "open", openedAt: "2026-03-22" },
      { id: "mt-3", title: "Pool gate repair", priority: "low", status: "closed", openedAt: "2026-03-01", resolvedAt: "2026-03-04" }
    ],
    vendors: [
      { id: "v-1", name: "North Star Maintenance", category: "Maintenance", contactEmail: "ops@northstar.demo" },
      { id: "v-2", name: "Summit Roofing", category: "Capex", contactEmail: "team@summit.demo" }
    ],
    activity: [
      { id: "a-1", label: "March rent roll imported with 98.4% field completion", timestamp: "2026-03-28T11:00:00Z", type: "operations" },
      { id: "a-2", label: "Delinquency improved by 40 bps after renewal push", timestamp: "2026-03-26T15:30:00Z", type: "capital" },
      { id: "a-3", label: "Roof scope added to capex pipeline", timestamp: "2026-03-21T09:15:00Z", type: "risk" }
    ]
  },
  {
    id: "asset-harbor",
    name: "Harbor Exchange",
    market: "Charlotte, NC",
    assetClass: "commercial",
    stage: "refinance",
    address: "920 Mint Street, Charlotte, NC",
    acquisitionDate: "2025-01-08",
    purchasePrice: 26400000,
    currentNoi: 2318000,
    noiSeries: [
      { month: "Nov", noi: 182000 },
      { month: "Dec", noi: 184500 },
      { month: "Jan", noi: 188000 },
      { month: "Feb", noi: 191500 },
      { month: "Mar", noi: 194200 },
      { month: "Apr", noi: 198000 },
    ],
    occupancyRate: 0.91,
    rentRollStrength: 84,
    leaseRiskScore: 63,
    squareFeet: 96500,
    leases: [
      { id: "ls-1", tenantName: "Northline Advisory", suite: "1200", annualRent: 742000, monthlyRent: 61833, camRecovery: 128000, escalationPct: 2.5, expirationDate: "2028-12-31", exposurePercent: 22 },
      { id: "ls-2", tenantName: "Helio Health", suite: "900", annualRent: 513000, monthlyRent: 42750, camRecovery: 91000, escalationPct: 2.25, expirationDate: "2027-06-30", exposurePercent: 16 },
      { id: "ls-3", tenantName: "Harbor Legal", suite: "700", annualRent: 388000, monthlyRent: 32333, camRecovery: 74000, escalationPct: 2.0, expirationDate: "2026-11-30", exposurePercent: 11 }
    ],
    rentRoll: [
      { id: "rrc-1", tenantName: "Northline Advisory", unitOrSuite: "1200", monthlyRent: 61833, status: "occupied", delinquent: false, leaseEnd: "2028-12-31" },
      { id: "rrc-2", tenantName: "Helio Health", unitOrSuite: "900", monthlyRent: 42750, status: "occupied", delinquent: false, leaseEnd: "2027-06-30" },
      { id: "rrc-3", tenantName: "Harbor Legal", unitOrSuite: "700", monthlyRent: 32333, status: "occupied", delinquent: false, leaseEnd: "2026-11-30" },
      { id: "rrc-4", tenantName: "Suite 500", unitOrSuite: "500", monthlyRent: 0, status: "vacant", delinquent: false }
    ],
    capex: [
      { id: "cx-3", title: "Lobby modernization", category: "Tenant experience", status: "committed", budget: 680000, committed: 510000, targetDate: "2026-08-20" },
      { id: "cx-4", title: "Spec suite conversion", category: "Leasing", status: "planned", budget: 340000, committed: 70000, targetDate: "2026-07-10" }
    ],
    maintenance: [
      { id: "mt-4", title: "Elevator quarterly service", priority: "medium", status: "scheduled", openedAt: "2026-03-12" },
      { id: "mt-5", title: "Conference floor lighting", priority: "low", status: "closed", openedAt: "2026-03-03", resolvedAt: "2026-03-06" }
    ],
    vendors: [
      { id: "v-3", name: "Precision Building Services", category: "Facilities", contactEmail: "hello@precision.demo" },
      { id: "v-4", name: "Arc Tenant Improvements", category: "Leasing", contactEmail: "office@arc.demo" }
    ],
    activity: [
      { id: "a-4", label: "Lease ladder tightened after Helio extension discussions", timestamp: "2026-03-29T14:45:00Z", type: "capital" },
      { id: "a-5", label: "Vacant spec suite added to lender narrative", timestamp: "2026-03-25T10:20:00Z", type: "risk" },
      { id: "a-6", label: "Refinance checklist moved to 92% complete", timestamp: "2026-03-20T08:55:00Z", type: "capital" }
    ]
  }
];

export const investorAccounts: InvestorAccount[] = [
  {
    id: "inv-1",
    name: "North Peak Capital",
    email: "northpeak@investor.demo",
    commitment: 8500000,
    entityName: "Trionfo Multifamily I",
    ownershipBasisPoints: 3400,
    assetIds: ["asset-redwood"],
    distributions: [
      { quarter: "Q3 2025", amount: 182000 },
      { quarter: "Q4 2025", amount: 194000 },
      { quarter: "Q1 2026", amount: 207000 }
    ]
  },
  {
    id: "inv-2",
    name: "Summit Pension Advisors",
    email: "summit@investor.demo",
    commitment: 12400000,
    entityName: "Trionfo Office Credit",
    ownershipBasisPoints: 4100,
    assetIds: ["asset-harbor"],
    distributions: [
      { quarter: "Q3 2025", amount: 246000 },
      { quarter: "Q4 2025", amount: 252000 },
      { quarter: "Q1 2026", amount: 265000 }
    ]
  }
];

export const documents: DocumentRecord[] = [
  {
    id: "doc-1",
    title: "Redwood March Rent Roll",
    category: "Rent Roll",
    assetId: "asset-redwood",
    accessLevel: "internal",
    body: "Normalized rent roll export with delinquency flags, lease-end dates, and field completeness score."
  },
  {
    id: "doc-2",
    title: "Harbor Lease Abstract Summary",
    category: "Lease",
    assetId: "asset-harbor",
    accessLevel: "lender",
    signedToken: "doc-harbor-lease-2026",
    expiresAt: "2026-05-15T00:00:00Z",
    body: "Lease abstract summary highlighting tenant exposure, expirations, CAM recovery, and escalation schedule."
  },
  {
    id: "doc-3",
    title: "Q1 Investor Update",
    category: "Investor Update",
    accessLevel: "investor",
    signedToken: "doc-investor-q1-2026",
    expiresAt: "2026-04-30T00:00:00Z",
    body: "Portfolio update covering NOI growth, capex pacing, lease risk, and refinance readiness across the platform."
  }
];

export const lenderPacks: LenderPack[] = [
  {
    id: "lp-1",
    assetId: "asset-harbor",
    generatedAt: "2026-03-30T18:20:00Z",
    qualityScore: 91,
    dscrSnapshot: 1.39,
    shareToken: "harbor-lender-2026",
    tokenExpiresAt: "2026-04-14T00:00:00Z",
    complianceChecklist: [
      { label: "Trailing 12 NOI bridge", complete: true },
      { label: "Current rent roll", complete: true },
      { label: "Lease expiration ladder", complete: true },
      { label: "Capex schedule", complete: true },
      { label: "Insurance and compliance docs", complete: false }
    ]
  },
  {
    id: "lp-2",
    assetId: "asset-redwood",
    generatedAt: "2026-03-29T14:05:00Z",
    qualityScore: 88,
    dscrSnapshot: 1.47,
    shareToken: "redwood-lender-2026",
    tokenExpiresAt: "2026-04-12T00:00:00Z",
    complianceChecklist: [
      { label: "Trailing 12 NOI bridge", complete: true },
      { label: "Current rent roll", complete: true },
      { label: "Delinquency aging", complete: true },
      { label: "Capex schedule", complete: true },
      { label: "Environmental certificate", complete: false }
    ]
  }
];
