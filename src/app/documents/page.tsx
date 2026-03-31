import Link from "next/link";
import { FileCheck2, LockKeyhole, TimerReset } from "lucide-react";
import { SectionCard } from "@/components/common/section-card";
import { StatusPill } from "@/components/common/status-pill";
import { requireSectionAccess } from "@/lib/auth";
import { documents } from "@/lib/demo-data";
import { formatDate } from "@/lib/utils";

export default async function DocumentsPage() {
  await requireSectionAccess("documents");

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(7,15,24,0.94),rgba(38,25,20,0.88))] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Document vault</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Controlled access to the documents that move capital.</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Internal files stay internal. Investor and lender documents are exposed through signed, time-limited access paths.</p>
      </section>
      <SectionCard eyebrow="Vault" title="Signed document access" description="The vault keeps documents permissioned and shareable without relying on ad hoc email trails.">
        <div className="space-y-4">
          {documents.map((document) => (
            <div key={document.id} className="rounded-[26px] border border-white/10 bg-white/[0.03] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-semibold text-white">{document.title}</h2>
                    <StatusPill label={document.accessLevel} tone={document.accessLevel === "internal" ? "neutral" : document.accessLevel === "investor" ? "good" : "warn"} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{document.category}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {document.signedToken ? (
                    <Link href={`/api/documents/${document.id}?token=${document.signedToken}`} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                      Open signed view
                    </Link>
                  ) : (
                    <StatusPill label="Internal only" />
                  )}
                </div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
                  <FileCheck2 className="h-4 w-4 text-cyan-200" />
                  <p className="mt-3 text-sm text-slate-400">Category</p>
                  <p className="mt-1 font-semibold text-white">{document.category}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
                  <LockKeyhole className="h-4 w-4 text-cyan-200" />
                  <p className="mt-3 text-sm text-slate-400">Access</p>
                  <p className="mt-1 font-semibold text-white">{document.accessLevel}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4">
                  <TimerReset className="h-4 w-4 text-cyan-200" />
                  <p className="mt-3 text-sm text-slate-400">Expiry</p>
                  <p className="mt-1 font-semibold text-white">{document.expiresAt ? formatDate(document.expiresAt) : "Persistent"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
