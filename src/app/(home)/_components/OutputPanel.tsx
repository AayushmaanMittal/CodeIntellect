"use client";
import React from "react";
import { useCodeEditorStore } from "../../../store/useCodeEditorStore";

import {
  AlertTriangle,
  CheckCircle,
  Copy,
  Download,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import ScanProgress from "./ScanProgress";

function OutputPanel() {
  
  const { output, error, isRunning, explanation, fixedCode } = useCodeEditorStore();
  const [isCopied, setIsCopied] = useState(false);

  const [activeTab, setActiveTab] = useState("report"); // "report" | "fixed"

  const hasContent = Boolean(error || explanation || fixedCode);
  // console.log("Rendering OutputPanel with explanation:", fixedCode);
  // console.log("Rendering OutputPanel with explanation:", explanation);

  // Copy output
  const handleCopy = async () => {
    const content = activeTab === "report" ? explanation : fixedCode;
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  // Download output
  const handleDownload = async () => {
    const content = activeTab === "report" ? explanation : fixedCode;
    if (!content) return;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = activeTab === "report" ? "Security_Report.txt" : "Fixed_Code.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative flex flex-col h-full min-h-0">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 rounded-xl blur-2xl" />

      <div className="relative bg-[#0a0a0a]/90 backdrop-blur rounded-lg shadow-2xl shadow-black/50 border border-white/10 p-4 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0a0a0a] ring-1 ring-white/10">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-medium text-white">Scan Results</span>
              {hasContent && <div className="text-xs text-white/60">{new Date().toLocaleString()}</div>}
            </div>
          </div>

          {/* Copy/Download */}
          {hasContent && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-white/80 hover:text-white bg-[#0a0a0a] rounded-full ring-1 ring-white/10 hover:ring-white/20 transition-all"
              >
                {isCopied ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-white/80 hover:text-white bg-[#0a0a0a] rounded-full ring-1 ring-white/10 hover:ring-white/20 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          )}
        </div>

        {/* Tabs */}
        {hasContent && (
          <div className="flex gap-3 border-b border-white/10 pb-2 mb-3">
            <button
              onClick={() => setActiveTab("report")}
              className={`px-3 py-1.5 rounded ${activeTab === "report" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"}`}
            >
              Report
            </button>

            <button
              onClick={() => setActiveTab("fixed")}
              className={`px-3 py-1.5 rounded ${activeTab === "fixed" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"}`}
            >
              Fixed Code
            </button>
          </div>
        )}

        {/* Content */}
        <div className="relative flex-1 min-h-0 overflow-hidden">
          <div className="absolute inset-0 bg-[#0a0a0a] backdrop-blur-sm p-4 overflow-auto font-mono text-sm">
            {isRunning ? (
              <ScanProgress />
            ) : error ? (
              <div className="text-white flex gap-3">
                <AlertTriangle className="w-5 h-5 mt-1" />
                <div>
                  <div className="font-medium">Execution Error</div>
                  <pre className="whitespace-pre-wrap text-white/80">{error}</pre>
                </div>
              </div>
            ) : activeTab === "report" ? (
              // Render markdown explanation
              <ReactMarkdown
                components={{
                  p: (props) => <p className="text-white/90 text-[13px] leading-relaxed mb-3">{props.children}</p>,
                  code: (props) => <code className="bg-black/20 px-1.5 py-0.5 rounded text-red-300 text-[12px]">{props.children}</code>,
                  pre: (props) => <pre className="bg-black/30 p-3 rounded overflow-x-auto text-[12px] mb-4">{props.children}</pre>,
                  li: (props) => <li className="ml-4 list-disc text-white/90 text-[13px] leading-relaxed mb-1.5">{props.children}</li>,
                  strong: (props) => <strong className="text-white text-[13px] font-semibold">{props.children}</strong>,
                  h1: (props) => <h1 className="text-white text-[15px] font-bold mb-3 mt-4">{props.children}</h1>,
                  h2: (props) => <h2 className="text-white text-[14px] font-semibold mb-2 mt-3">{props.children}</h2>,
                  h3: (props) => <h3 className="text-white text-[13px] font-medium mb-2 mt-2">{props.children}</h3>,
                }}
              >
                {explanation || "No report available."}
              </ReactMarkdown>
            ) : (
              // Fixed code view
              <pre className="bg-black/30 p-4 rounded text-[13px] text-green-300 overflow-x-auto whitespace-pre-wrap">
                {fixedCode || "No fixed code returned."}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OutputPanel;
