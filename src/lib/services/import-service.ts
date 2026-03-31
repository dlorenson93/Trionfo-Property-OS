import type { ImportKind, ImportMapping, ImportRowResult } from "@/lib/types";

const requiredFields: Record<ImportKind, string[]> = {
  "rent-roll": ["tenant", "unit", "rent", "status"],
  lease: ["tenant", "suite", "annualRent", "expirationDate"],
  transactions: ["date", "description", "amount", "type"],
};

export function parseCsv(text: string) {
  const rows = text
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split(",").map((cell) => cell.trim()));

  if (rows.length === 0) {
    return { headers: [], rows: [] };
  }

  const [headers, ...body] = rows;
  return { headers, rows: body };
}

export function validateImport(kind: ImportKind, headers: string[], rows: string[][], mapping: ImportMapping) {
  const missing = requiredFields[kind].filter((field) => !Object.values(mapping).includes(field));
  const report: ImportRowResult[] = rows.map((row, index) => {
    const normalized: Record<string, string | number | boolean> = {};
    const errors: string[] = [];

    headers.forEach((header, cellIndex) => {
      const mappedField = mapping[header];
      if (!mappedField) {
        return;
      }

      const rawValue = row[cellIndex] ?? "";
      normalized[mappedField] = mappedField === "rent" || mappedField === "annualRent" || mappedField === "amount"
        ? Number(rawValue)
        : rawValue;
    });

    for (const field of requiredFields[kind]) {
      if (normalized[field] === undefined || normalized[field] === "" || Number.isNaN(normalized[field])) {
        errors.push(`Missing or invalid ${field}`);
      }
    }

    if ((normalized.status as string | undefined) === "vacant" && kind === "rent-roll") {
      normalized.rent = 0;
    }

    return {
      index: index + 1,
      accepted: errors.length === 0,
      errors,
      normalized,
    };
  });

  return {
    missingRequiredMappings: missing,
    acceptedRows: report.filter((row) => row.accepted).length,
    rejectedRows: report.filter((row) => !row.accepted).length,
    report,
  };
}

export const importTemplates: Record<ImportKind, string> = {
  "rent-roll": "tenant,unit,rent,status\nResident 101,101,1740,occupied\nResident 202,202,0,vacant",
  lease: "tenant,suite,annualRent,expirationDate\nNorthline Advisory,1200,742000,2028-12-31",
  transactions: "date,description,amount,type\n2026-03-01,Rent collection,185000,income",
};
