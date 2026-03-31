import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { getLenderNarrative, getLenderPackByToken } from "@/lib/services/lender-service";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function LenderTokenPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const pack = getLenderPackByToken(token);

  if (!pack) {
    notFound();
  }

  const narrative = getLenderNarrative(pack.assetId);
  if (!narrative || !narrative.pack) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(15,32,52,0.88))] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Secure lender view</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">{narrative.asset.name}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Read-only refinance view delivered through an expiring token. Built for lender review, not internal navigation.</p>
      </section>
      <SectionCard eyebrow="Snapshot" title="Live refinance summary" description="The lender sees current operating quality, debt coverage, and open execution items in one place.">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4"><p className="text-sm text-slate-400">DSCR</p><p className="mt-1 text-2xl font-semibold text-white">{narrative.pack.dscrSnapshot.toFixed(2)}x</p></div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4"><p className="text-sm text-slate-400">NOI</p><p className="mt-1 text-2xl font-semibold text-white">{formatCurrency(narrative.asset.currentNoi)}</p></div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4"><p className="text-sm text-slate-400">Occupancy</p><p className="mt-1 text-2xl font-semibold text-white">{(narrative.asset.occupancyRate * 100).toFixed(1)}%</p></div>
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4"><p className="text-sm text-slate-400">Token expiry</p><p className="mt-1 text-2xl font-semibold text-white">{formatDate(narrative.pack.tokenExpiresAt)}</p></div>
        </div>
      </SectionCard>
      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <SectionCard eyebrow="NOI bridge" title="Month-to-month variance">
          <div className="space-y-3">
            {narrative.bridge.map((entry) => (
              <div key={entry.month} className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                <span>{entry.month}</span>
                <span>{formatCurrency(entry.variance)}</span>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard eyebrow="Documents" title="Indexed lender materials">
          <div className="space-y-3">
            {narrative.documentIndex.map((document) => (
              <div key={document.id} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">{document.title}</p>
                    <p className="mt-1 text-sm text-slate-400">{document.category}</p>
                  </div>
                  {document.signedToken ? <Link href={`/api/documents/${document.id}?token=${document.signedToken}`} className="text-sm font-semibold text-cyan-200">Open</Link> : <StatusPill label="Internal" />}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
