import Link from "next/link";

const SnippetNotFound = () => {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <div className="max-w-md rounded-xl border border-zinc-800 bg-[#161618] p-8 shadow-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          404 // Not Found
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-zinc-100">
          Snippet doesn&apos;t exist
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          This link may be mistyped or the snippet is no longer available.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          <span>Create a new snippet</span>
        </Link>
      </div>
    </main>
  );
};

export default SnippetNotFound;
