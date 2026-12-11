import Link from "next/link";

const BrandLogo = () => {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 text-zinc-100 transition-opacity hover:opacity-90"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-sm font-semibold text-emerald-400 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]">
        &gt;_
      </span>
      <span className="font-mono text-base font-semibold tracking-tight">
        paste<span className="text-emerald-400">.bin</span>
      </span>
    </Link>
  );
};

export default BrandLogo;
