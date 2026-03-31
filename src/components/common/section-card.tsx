import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionCardProps = {
  title?: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function SectionCard({ title, eyebrow, description, children, className }: SectionCardProps) {
  return (
    <section
      className={cn(
        "rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,20,30,0.96),rgba(10,14,22,0.98))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur",
        className,
      )}
    >
      {(eyebrow || title || description) && (
        <div className="mb-5 space-y-2">
          {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">{eyebrow}</p> : null}
          {title ? <h2 className="text-xl font-semibold text-white">{title}</h2> : null}
          {description ? <p className="max-w-3xl text-sm text-slate-300">{description}</p> : null}
        </div>
      )}
      {children}
    </section>
  );
}
