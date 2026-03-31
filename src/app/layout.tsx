import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { cookies, headers } from "next/headers";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { AppShell } from "@/components/shell/app-shell";
import { demoUsers } from "@/lib/demo-data";
import type { UserRole } from "@/lib/types";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Trionfo Property OS",
  description: "Capital-grade real estate operating system for residential and commercial assets.",
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const role = (cookieStore.get("trionfo-role")?.value as UserRole | undefined) ?? "admin";
  const user = demoUsers.find((entry) => entry.role === role) ?? demoUsers[0];
  const pathname = headerStore.get("x-current-path") ?? "/";

  if (pathname.startsWith("/lender/") || pathname.startsWith("/lender-pack/")) {
    return (
      <html lang="en" className={manrope.variable}>
        <body className={`${manrope.className} antialiased`}>{children}</body>
      </html>
    );
  }

  return (
    <html lang="en" className={manrope.variable}>
      <body className={`${manrope.className} antialiased`}>
        <AppShell user={user} role={role} currentPath={pathname}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
