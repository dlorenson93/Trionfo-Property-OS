"use client";

import { useMemo, useState } from "react";
import type { ImportKind, ImportMapping } from "@/lib/types";
import { importTemplates, parseCsv, validateImport } from "@/lib/services/import-service";
import { SectionCard } from "@/components/common/section-card";

const fieldOptions: Record<ImportKind, Array<{ label: string; value: string }>> = {
  "rent-roll": [
    { label: "Tenant", value: "tenant" },
    { label: "Unit", value: "unit" },
    { label: "Rent", value: "rent" },
    { label: "Status", value: "status" },
  ],
  lease: [
    { label: "Tenant", value: "tenant" },
    { label: "Suite", value: "suite" },
    { label: "Annual rent", value: "annualRent" },
    { label: "Expiration date", value: "expirationDate" },
  ],
  transactions: [
    { label: "Date", value: "date" },
    { label: "Description", value: "description" },
    { label: "Amount", value: "amount" },
    { label: "Type", value: "type" },
  ],
};

export function CsvImportLab() {
  const [kind, setKind] = useState<ImportKind>("rent-roll");
  const [text, setText] = useState(importTemplates["rent-roll"]);
  const [mapping, setMapping] = useState<ImportMapping>({
    tenant: "tenant",
    unit: "unit",
    rent: "rent",
    status: "status",
  });

  const parsed = useMemo(() => parseCsv(text), [text]);
  const report = useMemo(() => validateImport(kind, parsed.headers, parsed.rows, mapping), [kind, mapping, parsed.headers, parsed.rows]);

  function handleKindChange(nextKind: ImportKind) {
    setKind(nextKind);
    setText(importTemplates[nextKind]);
    const nextHeaders = parseCsv(importTemplates[nextKind]).headers;
    const nextMapping: ImportMapping = {};
    nextHeaders.forEach((header) => {
      nextMapping[header] = header;
    });
    setMapping(nextMapping);
  }

  return (
    <SectionCard
      eyebrow="Data intake"
      title="CSV import control room"
      description="Map source columns, validate row quality, and produce a clean import report before any operating data touches portfolio intelligence."
    >
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(["rent-roll", "lease", "transactions"] as ImportKind[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleKindChange(option)}
                className={`rounded-full border px-4 py-2 text-sm ${kind === option ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-100" : "border-white/10 bg-white/5 text-slate-300"}`}
              >
                {option}
              </button>
            ))}
          </div>
          <textarea value={text} onChange={(event) => setText(event.target.value)} className="min-h-72 w-full rounded-[24px] border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-200 outline-none" />
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
            <p className="font-medium text-white">Validation summary</p>
            <p className="mt-2">Accepted rows: {report.acceptedRows}</p>
            <p>Rejected rows: {report.rejectedRows}</p>
            <p className="mt-2 text-amber-200">Missing mappings: {report.missingRequiredMappings.length ? report.missingRequiredMappings.join(", ") : "none"}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {parsed.headers.map((header) => (
              <label key={header} className="space-y-2 rounded-[24px] border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                <span className="block text-white">{header}</span>
                <select
                  value={mapping[header] ?? ""}
                  onChange={(event) => setMapping((current) => ({ ...current, [header]: event.target.value }))}
                  className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 outline-none"
                >
                  <option value="">Ignore</option>
                  {fieldOptions[kind].map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
            <p className="text-sm font-medium text-white">Import report</p>
            <div className="mt-4 space-y-3">
              {report.report.map((row) => (
                <div key={row.index} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between gap-4">
                    <span>Row {row.index}</span>
                    <span className={row.accepted ? "text-emerald-300" : "text-rose-300"}>{row.accepted ? "Accepted" : "Rejected"}</span>
                  </div>
                  {row.errors.length ? <p className="mt-2 text-rose-200">{row.errors.join("; ")}</p> : null}
                  <p className="mt-2 break-all text-xs text-slate-400">{JSON.stringify(row.normalized)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
