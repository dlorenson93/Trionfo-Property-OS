import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/80">Trionfo Property OS</p>
      <h1 className="text-4xl font-semibold tracking-tight text-white">Requested view unavailable</h1>
      <p className="max-w-xl text-base leading-7 text-slate-400">The page, share token, or asset record could not be resolved. Return to the platform shell and reopen the intended workflow.</p>
      <Link href="/" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100">Return home</Link>
    </div>
  );
}
