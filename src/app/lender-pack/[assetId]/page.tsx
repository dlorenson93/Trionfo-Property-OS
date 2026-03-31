import { notFound } from "next/navigation";
import { PrintPackButton } from "@/components/lender/print-pack-button";
import { getLenderNarrative } from "@/lib/services/lender-service";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function LenderPackPage({ params }: { params: Promise<{ assetId: string }> }) {
  const { assetId } = await params;
  const narrative = getLenderNarrative(assetId);

  if (!narrative || !narrative.pack) {
    notFound();
  }

  return (
    <div className="print-shell min-h-screen p-6 md:p-10">
      <div className="print-hide mb-6 flex justify-end">
        <PrintPackButton />
      </div>
      <div className="mx-auto max-w-5xl space-y-8 rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
        <header className="border-b border-slate-200 pb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-sky-700">Trionfo lender pack</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-950">{narrative.asset.name}</h1>
          <p className="mt-3 text-base leading-7 text-slate-600">Generated {formatDate(narrative.pack.generatedAt)} · DSCR {narrative.pack.dscrSnapshot.toFixed(2)}x · Quality score {narrative.pack.qualityScore}/100</p>
        </header>
        <section className="grid gap-4 md:grid-cols-4">
          <div className="rounded-[24px] border border-slate-200 p-4"><p className="text-sm text-slate-500">Current NOI</p><p className="mt-2 text-2xl font-semibold text-slate-950">{formatCurrency(narrative.asset.currentNoi)}</p></div>
          <div className="rounded-[24px] border border-slate-200 p-4"><p className="text-sm text-slate-500">Occupancy</p><p className="mt-2 text-2xl font-semibold text-slate-950">{(narrative.asset.occupancyRate * 100).toFixed(1)}%</p></div>
          <div className="rounded-[24px] border border-slate-200 p-4"><p className="text-sm text-slate-500">Rent roll strength</p><p className="mt-2 text-2xl font-semibold text-slate-950">{narrative.asset.rentRollStrength}/100</p></div>
          <div className="rounded-[24px] border border-slate-200 p-4"><p className="text-sm text-slate-500">Open capex</p><p className="mt-2 text-2xl font-semibold text-slate-950">{formatCurrency(narrative.openCapex)}</p></div>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-950">NOI bridge</h2>
          <div className="mt-4 space-y-3">
            {narrative.bridge.map((entry) => (
              <div key={entry.month} className="flex items-center justify-between rounded-[18px] border border-slate-200 px-4 py-3 text-sm text-slate-700">
                <span>{entry.month}</span>
                <span>{formatCurrency(entry.variance)}</span>
              </div>
            ))}
          </div>
        </section>
        {narrative.leaseLadder.length ? (
          <section>
            <h2 className="text-xl font-semibold text-slate-950">Lease expiration ladder</h2>
            <div className="mt-4 space-y-3">
              {narrative.leaseLadder.map((lease) => (
                <div key={`${lease.tenant}-${lease.expirationDate}`} className="grid gap-3 rounded-[18px] border border-slate-200 px-4 py-3 text-sm text-slate-700 md:grid-cols-4">
                  <span>{lease.tenant}</span>
                  <span>{formatDate(lease.expirationDate)}</span>
                  <span>{formatCurrency(lease.annualRent)}</span>
                  <span>{lease.exposurePercent}% exposure</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}
        <section>
          <h2 className="text-xl font-semibold text-slate-950">Compliance checklist</h2>
          <div className="mt-4 space-y-3">
            {narrative.pack.complianceChecklist.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-[18px] border border-slate-200 px-4 py-3 text-sm text-slate-700">
                <span>{item.label}</span>
                <span>{item.complete ? "Complete" : "Open"}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
