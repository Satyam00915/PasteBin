"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { getCodeStats, getLanguageMeta } from "@/lib/editor";

interface EditorShellProps {
  headerRight?: ReactNode;
  titleNode: ReactNode;
  toolbarRight: ReactNode;
  content: string;
  language: string;
  footerExtra?: string;
  error?: string | null;
  children: ReactNode;
}

const EditorShell = ({
  headerRight,
  titleNode,
  toolbarRight,
  content,
  language,
  footerExtra,
  error,
  children,
}: EditorShellProps) => {
  const { lines, chars } = getCodeStats(content);
  const langMeta = getLanguageMeta(language);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-5 flex items-center justify-between gap-4">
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

        {headerRight && <div className="flex items-center gap-2">{headerRight}</div>}
      </header>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <section className="flex flex-1 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#1e1e1e] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 bg-[#161618] px-4 py-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>
            <div className="min-w-0 flex-1">{titleNode}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2">{toolbarRight}</div>
        </div>

        <div className="flex-1 bg-[#1e1e1e]">{children}</div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/90 bg-[#161618] px-4 py-2 font-mono text-[11px] text-zinc-500">
          <div className="flex items-center gap-3">
            <span>
              {lines} {lines === 1 ? "line" : "lines"}
            </span>
            <span className="text-zinc-700">·</span>
            <span>{chars} chars</span>
            {footerExtra && (
              <>
                <span className="text-zinc-700">·</span>
                <span className="text-zinc-400">{footerExtra}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-zinc-400">.{langMeta.ext}</span>
            <span className="text-zinc-700">·</span>
            <span>{langMeta.label}</span>
            <span className="text-zinc-700">·</span>
            <span>UTF-8</span>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default EditorShell;
