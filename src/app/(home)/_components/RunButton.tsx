"use client";

import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { Loader2, Play } from "lucide-react";
import { api } from "../../../../convex/_generated/api";

interface RunButtonProps {
  collapsed?: boolean;
}

function RunButton({ collapsed = false }: RunButtonProps) {
  const { user } = useUser();
  const saveExecution = useMutation(api.codeExecutions.saveExecution);

  // 👇 Add analyzeVulnerabilities here
  const {
    language,
    isRunning,
    setIsRunning,
    getCode,
    analyzeVulnerabilities,
    explanation,
    fixedCode,
  } = useCodeEditorStore();

  const handleRun = async () => {
    const code = getCode();
    if (!code || !language) return;

    try {
      setIsRunning(true);

      // 1️⃣ Call your REAL backend vulnerability scanner
      await analyzeVulnerabilities();

      // 2️⃣ Save execution only if user logged in
      if (user) {
        await saveExecution({
          language,
          code,
          output: explanation || "",
          error: undefined,
        });
      }
    } catch (err) {
      console.error("Scan failed:", err);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <button
      onClick={handleRun}
      disabled={isRunning}
      className={`flex items-center gap-3 w-full py-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 text-sm disabled:opacity-50 disabled:cursor-not-allowed ${
        collapsed ? "justify-center" : "justify-start"
      }`}
    >
      {isRunning ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Play className="w-5 h-5" />
      )}
      {!collapsed && <span>Run</span>}
    </button>
  );
}

export default RunButton;
