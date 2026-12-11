"use client";

import type { EditorProps } from "@monaco-editor/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[62vh] w-full items-center justify-center bg-[#1e1e1e] font-mono text-xs text-zinc-500">
      Loading editor...
    </div>
  ),
});

const CodeEditor = (props: EditorProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => {
      cancelAnimationFrame(frameId);
      queueMicrotask(() => setMounted(false));
    };
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-[62vh] w-full items-center justify-center bg-[#1e1e1e] font-mono text-xs text-zinc-500">
        Loading editor...
      </div>
    );
  }

  return <MonacoEditor {...props} />;
};

export default CodeEditor;
