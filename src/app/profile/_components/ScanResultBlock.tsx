"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ScanResultBlock({
  output,
  error,
}: {
  output: string;
  error?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const content = error || output;
  const isLong = content.length > 600;

  return (
    <div className="mt-4">
      <h4 className="text-sm font-medium text-white mb-2">Security Scan Result</h4>
      <div className="p-4 rounded-lg bg-[#0a0a0a] relative min-h-[120px] border border-white/10">
        {error ? (
          <pre className="text-sm text-white whitespace-pre-wrap leading-relaxed">
            {error}
          </pre>
        ) : content ? (
          <div className="text-[12px] font-mono relative space-y-4">
            <div className={`overflow-hidden transition-all ${expanded ? "" : "max-h-[300px]"}`}>
              <div className="space-y-4">
                <ReactMarkdown>{output.trim()}</ReactMarkdown>
              </div>
            </div>

            {isLong && (
              <button
                onClick={() => setExpanded((prev) => !prev)}
                className="absolute bottom-2 right-2 px-2 py-1 bg-white/10 text-white rounded text-xs flex items-center gap-1 hover:bg-white/20 transition-colors z-10"
              >
                {expanded ? (
                  <>
                    Show Less <ChevronUp className="w-3 h-3" />
                  </>
                ) : (
                  <>
                    Show More <ChevronDown className="w-3 h-3" />
                  </>
                )}
              </button>
            )}
          </div>
        ) : (
          <p className="text-xs text-white/50 italic">No scan results available.</p>
        )}
      </div>
    </div>
  );
}
