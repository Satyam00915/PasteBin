import type { EditorProps } from "@monaco-editor/react";

export interface LanguageOption {
  value: string;
  label: string;
  ext: string;
}

export const LANGUAGES: LanguageOption[] = [
  { value: "javascript", label: "JavaScript", ext: "js" },
  { value: "typescript", label: "TypeScript", ext: "ts" },
  { value: "python", label: "Python", ext: "py" },
  { value: "java", label: "Java", ext: "java" },
  { value: "cpp", label: "C++", ext: "cpp" },
];

export function getLanguageMeta(language: string): LanguageOption {
  return (
    LANGUAGES.find((item) => item.value === language) ?? {
      value: language,
      label: language,
      ext: "txt",
    }
  );
}

export function getCodeStats(content: string) {
  const lines = content.length === 0 ? 0 : content.split("\n").length;
  return { lines, chars: content.length };
}

type MonacoOptions = NonNullable<EditorProps["options"]>;

const BASE_MONACO_OPTIONS: MonacoOptions = {
  fontSize: 14,
  lineHeight: 22,
  padding: { top: 16, bottom: 16 },
  minimap: { enabled: false },
  wordWrap: "on",
  automaticLayout: true,
  scrollBeyondLastLine: false,
  fontFamily: "var(--font-source-code), monospace",
  fontLigatures: true,
  smoothScrolling: true,
};

export const EDITABLE_MONACO_OPTIONS: MonacoOptions = {
  ...BASE_MONACO_OPTIONS,
  readOnly: false,
  domReadOnly: false,
  renderLineHighlight: "line",
};

export const READONLY_MONACO_OPTIONS: MonacoOptions = {
  ...BASE_MONACO_OPTIONS,
  readOnly: true,
  domReadOnly: true,
  renderLineHighlight: "none",
};
