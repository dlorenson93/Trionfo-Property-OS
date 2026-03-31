import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { demoUsers } from "@/lib/demo-data";
import type { UserRole } from "@/lib/types";

const ROLE_COOKIE = "trionfo-role";

const roleAccess: Record<UserRole, string[]> = {
  admin: ["portfolio", "deals", "assets", "investors", "documents", "lender-ready"],
  "asset-manager": ["portfolio", "deals", "assets", "documents", "lender-ready"],
  investor: ["portfolio", "investors", "documents"],
  "lender-viewer": ["lender-ready", "documents"],
};

export async function getViewerRole(): Promise<UserRole> {
  const store = await cookies();
  const role = store.get(ROLE_COOKIE)?.value as UserRole | undefined;

  return role && demoUsers.some((user) => user.role === role) ? role : "admin";
}

export async function getViewerUser() {
  const role = await getViewerRole();
  return demoUsers.find((user) => user.role === role) ?? demoUsers[0];
}

export async function requireSectionAccess(section: string) {
  const role = await getViewerRole();
  if (!roleAccess[role].includes(section)) {
    redirect("/");
  }
}

export function isInvestorRole(role: UserRole) {
  return role === "investor";
}

export function isLenderRole(role: UserRole) {
  return role === "lender-viewer";
}

export const sectionsByRole = roleAccess;
