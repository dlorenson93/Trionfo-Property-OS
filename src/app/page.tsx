import Link from "next/link";
import { ArrowRight, Building2, ChartColumnBig, Landmark, ShieldCheck } from "lucide-react";
import { SectionCard } from "@/components/common/section-card";
import { demoUsers } from "@/lib/demo-data";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(8,14,24,0.96),rgba(10,24,36,0.88))] p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">Capital-grade operating system</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white lg:text-6xl">The system that turns operations into capital readiness.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Trionfo Property OS unifies deal flow, asset operations, investor visibility, and refinance readiness across residential and commercial portfolios.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/12 px-5 py-3 text-sm font-semibold text-cyan-100">
                Enter portfolio brain
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/deals" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200">
                Open deal engine
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: ChartColumnBig, label: "Portfolio intelligence", detail: "NOI, occupancy, lease risk, capex exposure, scoring." },
              { icon: Building2, label: "Dual asset-class native", detail: "Residential turnover and commercial lease ladders in one model." },
              { icon: Landmark, label: "Investor confidence", detail: "Read-only visibility into performance, updates, and distributions." },
              { icon: ShieldCheck, label: "Lender-ready by default", detail: "Live refinance dashboards, documents, compliance, and pack export." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                  <Icon className="h-5 w-5 text-cyan-200" />
                  <p className="mt-4 font-semibold text-white">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <SectionCard eyebrow="Demo access" title="Role-based walkthrough" description="Switch roles to review how the same operating data becomes internal control, investor confidence, and lender readiness.">
        <div className="grid gap-4 lg:grid-cols-4">
          {demoUsers.map((user) => (
            <Link key={user.id} href={`/?as=${user.role}`} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-400/30 hover:bg-cyan-400/8">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{user.role.replace(/-/g, " ")}</p>
              <p className="mt-3 text-lg font-semibold text-white">{user.name}</p>
              <p className="mt-1 text-sm text-slate-400">{user.email}</p>
            </Link>
          ))}
        </div>
      </SectionCard>
      <SectionCard eyebrow="Closed loop" title="End-to-end capital workflow" description="This MVP keeps the critical chain intact: intake, underwriting, conversion, operating updates, investor reporting, and lender export.">
        <div className="grid gap-4 lg:grid-cols-6">
          {["Lead", "Underwrite", "Acquire", "Operate", "Report", "Refinance"].map((step, index) => (
            <div key={step} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">0{index + 1}</p>
              <p className="mt-3 text-lg font-semibold text-white">{step}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
