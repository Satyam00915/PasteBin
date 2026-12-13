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
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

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
  const [editContent, setContent] = useState(content);
  const [loading, setLoading] = useState({
    update: false,
    delete: false,
  });
  const router = useRouter();

  const handleUpdate = async () => {
    setLoading((prev) => ({ ...prev, update: true }));
    try {
      const response = await axios.patch(`/api/snippets/${slug}`, {
        content: editContent,
      });
      if (!response.data.success) {
        toast.error(response.data.message);
        return;
      }
      toast.success(response.data.message);
      router.refresh();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
      console.log(err);
    } finally {
      setLoading((prev) => ({ ...prev, update: false }));
    }
  };

  const handleDelete = async () => {
    setLoading((prev) => ({ ...prev, delete: true }));
    try {
      const response = await axios.delete(`/api/snippets/${slug}`);
      if (!response.data.success) {
        toast.error(response.data.message);
        return;
      }
      toast.success(response.data.message);
      router.push("/");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
      console.log(err);
    } finally {
      setLoading((prev) => ({ ...prev, delete: false }));
    }
  };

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
        getText={() => editContent}
        label="Copy Code"
        copiedLabel="Code Copied"
      />
      {!readOnly && (
        <>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            onClick={handleUpdate}
            disabled={loading.update || loading.delete}
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            <span>{loading.update ? "Saving..." : "Update"}</span>
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={loading.delete || loading.update}
            className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:border-rose-500/50 hover:bg-rose-500/20 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
            <span>{loading.delete ? "Deleting..." : "Delete"}</span>
          </button>
        </>
      )}
    </>
  );

  return (
    <EditorShell
      headerRight={headerRight}
      titleNode={titleNode}
      toolbarRight={toolbarRight}
      content={editContent}
      language={language}
      footerExtra={`/s/${slug} · ${createdAtLabel}`}
    >
      <CodeEditor
        value={editContent}
        language={language}
        theme="vs-dark"
        height="62vh"
        onChange={(value) => {
          setContent(value || "");
        }}
        options={readOnly ? READONLY_MONACO_OPTIONS : EDITABLE_MONACO_OPTIONS}
      />
    </EditorShell>
  );
};

export default SnippetEditor;
