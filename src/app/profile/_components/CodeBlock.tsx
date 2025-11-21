"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface CodeBlockProps {
  code: string;
  language: string;
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = code.length > 600;

  return (
    <div className="mt-4">
      <h4 className="text-sm font-medium text-white mb-2">Code</h4>
      <div className="p-4 rounded-lg bg-[#0a0a0a] relative min-h-[120px] border border-white/10">
        <div className="text-[12px] font-mono relative space-y-4">
          <div className={`overflow-hidden transition-all ${expanded ? "" : "max-h-[300px]"}`}>
            <div className="space-y-4">
              <SyntaxHighlighter
                language={language}
                style={atomOneDark}
                customStyle={{
                  background: "transparent",
                  padding: 0,
                  margin: 0,
                }}
              >
                {code}
              </SyntaxHighlighter>
            </div>
          </div>

          {isLong && (
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="absolute bottom-2 right-2 px-2 py-1 bg-white/10 text-white rounded text-xs flex items-center gap-1 hover:bg-white/20 transition-colors"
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
      </div>
    </div>
  );
}