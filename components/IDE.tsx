"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CodeEditor from "@/components/CodeEditor";
import CopyButton from "@/components/CopyButton";
import EditorShell from "@/components/EditorShell";
import {
  EDITABLE_MONACO_OPTIONS,
  getLanguageMeta,
  LANGUAGES,
} from "@/lib/editor";
import { useSession } from "@/lib/auth-client";

const IDE = () => {
  const [content, setContent] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [title, setTitle] = useState("untitled");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPublic, setIsPublic] = useState(true);

  const [editingTitle, setEditingTitle] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const session = useSession();

  const langMeta = getLanguageMeta(language);

  useEffect(() => {
    if (editingTitle) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editingTitle]);

  const commitTitle = () => {
    setTitle((prev) => prev.trim() || "untitled");
    setEditingTitle(false);
  };

  const handleShare = async () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError("Please add a title before sharing.");
      return;
    }
    if (!content.trim()) {
      setError("Write or paste some code before sharing.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const response = await axios.post("/api/snippets", {
        language,
        content,
        title: cleanTitle,
        isPublic: session.data ? isPublic : true,
      });

      if (!response.data.success) {
        throw new Error(response.data.message || "Failed to save snippet.");
      }

      router.push(`/s/${response.data.snippet.url}`);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Could not share snippet. Try again.",
        );
      } else {
        setError("Could not share snippet. Try again.");
      }
      setLoading(false);
    }
  };

  const titleNode = editingTitle ? (
    <input
      ref={inputRef}
      value={title}
      type="text"
      onChange={(e) => setTitle(e.target.value)}
      onBlur={commitTitle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === "Escape") {
          commitTitle();
        }
      }}
      className="w-full max-w-xs rounded border border-emerald-500/50 bg-zinc-900 px-2 py-0.5 font-mono text-sm text-zinc-100 outline-none"
    />
  ) : (
    <button
      type="button"
      onClick={() => setEditingTitle(true)}
      title="Click to rename"
      className="group inline-flex max-w-full items-center gap-1.5 rounded px-1.5 py-0.5 text-left font-mono text-sm text-zinc-200 transition-colors hover:bg-zinc-800/80 cursor-text"
    >
      <span className="truncate">{title}</span>
      <span className="text-zinc-500">.{langMeta.ext}</span>
      <svg
        className="h-3 w-3 shrink-0 text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      </svg>
    </button>
  );

  const toolbarRight = (
    <>
      <select
        aria-label="Select language"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="rounded-md border border-zinc-700/80 bg-zinc-800/70 px-2.5 py-1.5 text-xs font-medium text-zinc-200 outline-none transition-colors hover:border-zinc-600 focus:border-emerald-500/50 cursor-pointer"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.value} value={lang.value} className="bg-zinc-900">
            {lang.label}
          </option>
        ))}
      </select>

      <CopyButton getText={() => content} />

      {session.data && (
        <select
          value={isPublic ? "Public" : "Private"}
          onChange={(e) => setIsPublic(e.target.value === "Public")}
          className="rounded-md border border-zinc-700/80 bg-zinc-800/70 px-2.5 py-1.5 text-xs font-medium text-zinc-200 outline-none transition-colors hover:border-zinc-600 focus:border-emerald-500/50 cursor-pointer"
        >
          <option value={"Public"} className="bg-zinc-900">
            Public
          </option>
          <option value={"Private"} className="bg-zinc-900">
            Private
          </option>
        </select>
      )}

      <button
        type="button"
        onClick={handleShare}
        disabled={loading}
        className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <polyline points="16 6 12 2 8 6" />
          <line x1="12" x2="12" y1="2" y2="15" />
        </svg>
        <span>{loading ? "Sharing..." : "Share"}</span>
      </button>
    </>
  );

  return (
    <EditorShell
      headerRight={
        <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
          Click filename to rename · Instant link
        </span>
      }
      titleNode={titleNode}
      toolbarRight={toolbarRight}
      content={content}
      language={language}
      error={error}
    >
      <CodeEditor
        language={language}
        theme="vs-dark"
        height="62vh"
        onChange={(value) => {
          setContent(value || "");
          if (error) setError(null);
        }}
        options={EDITABLE_MONACO_OPTIONS}
      />
    </EditorShell>
  );
};

export default IDE;
