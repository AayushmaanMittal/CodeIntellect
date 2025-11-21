"use client";

import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import { useEffect, useState } from "react";
import { defineMonacoThemes, LANGUAGE_CONFIG } from "../_constants";
import { Editor } from "@monaco-editor/react";
import { RotateCcwIcon, Upload, Terminal } from "lucide-react";
import { useClerk } from "@clerk/nextjs";
import { EditorPanelSkeleton } from "./EditorPanelSkeleton";
import useMounted from "@/hooks/useMounted";
import { toast } from "sonner";
import FileExplorer from "./FileExplorer";

function EditorPanel() {
  const clerk = useClerk();
  const { language, editor, setEditor } = useCodeEditorStore();
  const mounted = useMounted();
  const [lineCount, setLineCount] = useState(0);
  const [currentFile, setCurrentFile] = useState("server.js");

  useEffect(() => {
    const savedCode = localStorage.getItem(`editor-code-${language}`);
    const newCode = savedCode || LANGUAGE_CONFIG[language].defaultCode;

    if (editor) {
      requestAnimationFrame(() => {
        try {
          editor.setValue(newCode);
          setLineCount(newCode.split("\n").length);
        } catch (e) {
          console.warn("Monaco editor.setValue failed:", e);
        }
      });
    }
  }, [language, editor]);

  const handleRefresh = () => {
    const defaultCode = LANGUAGE_CONFIG[language].defaultCode;
    if (editor) editor.setValue(defaultCode);
    setLineCount(defaultCode.split("\n").length);
    localStorage.removeItem(`editor-code-${language}`);
  };

  const handleEditorChange = (value: string | undefined) => {
    if (!value) return;

    const isPro = clerk.user?.publicMetadata?.isPro ?? false;
    const maxLines = isPro ? 1000 : 200;
    const lines = value.split("\n").length;
    setLineCount(lines);

    if (lines > maxLines) {
      toast.error(`Exceeded ${maxLines} lines.`, {
        description: `You wrote ${lines} lines.`,
        action: {
          label: "Upgrade",
          onClick: () => (window.location.href = "/pricing"),
        },
      });

      const prevCode = localStorage.getItem(`editor-code-${language}`);
      if (editor && prevCode) editor.setValue(prevCode);
      return;
    }

    localStorage.setItem(`editor-code-${language}`, value);
  };

  const handleFileSelect = (filePath: string, content?: string) => {
    setCurrentFile(filePath);
    if (content && editor) {
      editor.setValue(content);
      setLineCount(content.split("\n").length);
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative flex flex-col h-full min-h-0">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 rounded-xl blur-2xl" />

      <div className="relative flex flex-col flex-1 min-h-0 bg-[#0a0a0a]/90 backdrop-blur rounded-lg shadow-2xl shadow-black/50 border border-white/10 p-4">
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#0a0a0a] ring-1 ring-white/10">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">Code Editor</span>
              <span className="text-xs text-white/60">
                {currentFile} • {LANGUAGE_CONFIG[language].label.toUpperCase()} • {lineCount} lines
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {}}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-white/80 hover:text-white bg-[#0a0a0a] rounded-full ring-1 ring-white/10 hover:ring-white/20 transition-all"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload
            </button>
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-white/80 hover:text-white bg-[#0a0a0a] rounded-full ring-1 ring-white/10 hover:ring-white/20 transition-all"
            >
              <RotateCcwIcon className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-1 gap-4 min-h-0">
          <div className="w-48 flex-shrink-0 bg-[#0a0a0a] rounded-lg border border-white/10 overflow-hidden">
            <FileExplorer onFileSelect={handleFileSelect} />
          </div>

          <div className="flex-1 flex min-h-0 overflow-hidden bg-[#0a0a0a] rounded-lg border border-white/10">
            {clerk.loaded ? (
              <Editor
                language={language}
                onChange={handleEditorChange}
                theme="github-dark"
                beforeMount={defineMonacoThemes}
                onMount={(editor) => setEditor(editor)}
                options={{
                  minimap: { enabled: false },
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  padding: { top: 16, bottom: 16 },
                  renderWhitespace: "selection",
                  fontFamily: '"Fira Code", "Cascadia Code", Consolas, monospace',
                  fontLigatures: true,
                  fontSize: 11,
                  cursorBlinking: "smooth",
                  smoothScrolling: true,
                  contextmenu: true,
                  renderLineHighlight: "all",
                  lineHeight: 1.6,
                  letterSpacing: 0.5,
                  roundedSelection: true,
                  scrollbar: {
                    verticalScrollbarSize: 8,
                    horizontalScrollbarSize: 8,
                  },
                }}
              />
            ) : (
              <EditorPanelSkeleton />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditorPanel;
