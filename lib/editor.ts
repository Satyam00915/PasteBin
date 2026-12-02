import type { editor } from "monaco-editor";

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

export function getMonacoOptions(
  readOnly = false,
): editor.IStandaloneEditorConstructionOptions {
  return {
    readOnly,
    domReadOnly: readOnly,
    fontSize: 14,
    lineHeight: 22,
    padding: { top: 16, bottom: 16 },
    minimap: { enabled: false },
    wordWrap: "on",
    automaticLayout: true,
    scrollBeyondLastLine: false,
    renderLineHighlight: readOnly ? "none" : "line",
    fontFamily: "var(--font-source-code), monospace",
    fontLigatures: true,
    smoothScrolling: true,
  };
}
