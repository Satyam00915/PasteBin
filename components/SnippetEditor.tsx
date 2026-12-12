"use client";

import Link from "next/link";
import CodeEditor from "@/components/CodeEditor";
import CopyButton from "@/components/CopyButton";
import EditorShell from "@/components/EditorShell";
import {
  EDITABLE_MONACO_OPTIONS,
  getLanguageMeta,
  READONLY_MONACO_OPTIONS,
} from "@/lib/editor";

interface SnippetEditorProps {
  title: string;
  content: string;
  language: string;
  slug: string;
  createdAtLabel: string;
  isPublic: boolean;
  readOnly: boolean;
}

const SnippetEditor = ({
  title,
  content,
  language,
  slug,
  createdAtLabel,
  isPublic,
  readOnly,
}: SnippetEditorProps) => {
  const langMeta = getLanguageMeta(language);

  const headerRight = (
    <Link
      href="/"
      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
    >
      <span className="text-emerald-400">+</span>
      <span>New Snippet</span>
    </Link>
  );

  const titleNode = (
    <div className="flex min-w-0 items-center gap-2 font-mono text-sm">
      <span className="truncate text-zinc-100">{title}</span>
      <span className="text-zinc-500">.{langMeta.ext}</span>
      <span
        className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] uppercase tracking-wider ${
          isPublic
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
            : "border-amber-500/30 bg-amber-500/10 text-amber-300"
        }`}
      >
        {isPublic ? "Public" : "Private"}
      </span>
      <span className="rounded border border-zinc-700/80 bg-zinc-800/80 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
        {readOnly ? "Read-only" : "Editable"}
      </span>
    </div>
  );

  const toolbarRight = (
    <>
      <CopyButton
        getText={() => window.location.href}
        label="Copy Link"
        copiedLabel="Link Copied"
      />
      <CopyButton
        getText={() => content}
        label="Copy Code"
        copiedLabel="Code Copied"
      />
    </>
  );

  return (
    <EditorShell
      headerRight={headerRight}
      titleNode={titleNode}
      toolbarRight={toolbarRight}
      content={content}
      language={language}
      footerExtra={`/s/${slug} · ${createdAtLabel}`}
    >
      <CodeEditor
        value={content}
        language={language}
        theme="vs-dark"
        height="62vh"
        options={readOnly ? READONLY_MONACO_OPTIONS : EDITABLE_MONACO_OPTIONS}
      />
    </EditorShell>
  );
};

export default SnippetEditor;
