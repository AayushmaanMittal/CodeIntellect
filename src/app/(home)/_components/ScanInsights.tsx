"use client";

import {
  AlertTriangle,
  Shield,
  Skull,
  Bug,
  AlertOctagon,
  Bell,
} from "lucide-react";
import { useCodeEditorStore } from "@/store/useCodeEditorStore";

// Vulnerability object structure
interface VulnerabilityCard {
  type: "critical" | "high" | "medium" | "low" | "info";
  title: string;
  description: string;
  count: number;
  cwe?: string;
  location?: string;
  fix?: string;
}

// Icon to use for each severity type
const getVulnerabilityIcon = (type: VulnerabilityCard["type"]) => {
  switch (type) {
    case "critical":
      return <Skull className="w-5 h-5 text-white" />;
    case "high":
      return <AlertOctagon className="w-5 h-5 text-white" />;
    case "medium":
      return <AlertTriangle className="w-5 h-5 text-white" />;
    case "low":
      return <Bug className="w-5 h-5 text-white" />;
    case "info":
      return <Bell className="w-5 h-5 text-white" />;
  }
};

// Extract vulnerabilities from the explanation string
const parseVulnerabilities = (explanation: string): VulnerabilityCard[] => {
  if (!explanation) return [];

  try {
    const vulnSection = explanation
      .split("[VULNERABILITIES]")[1]
      ?.split("[DETAILED ANALYSIS]")[0];
    if (!vulnSection) return [];

    const vulnBlocks = vulnSection
      .split("\n")
      .filter((line) => {
        const trimmed = line.trim();
        return (
          trimmed &&
          !trimmed.startsWith(",") &&
          !trimmed.includes("[object Object]") &&
          (trimmed.startsWith("- Type:") ||
            trimmed.startsWith("- Title:") ||
            trimmed.startsWith("- Description:") ||
            trimmed.startsWith("- Count:") ||
            trimmed.startsWith("- CWE:") ||
            trimmed.startsWith("- Location:") ||
            trimmed.startsWith("- Fix:"))
        );
      })
      .join("\n")
      .split(/\n\s*\n/);

    return vulnBlocks
      .map((block): VulnerabilityCard | null => {
        const typeMatch = block.match(/- Type:\s*(\w+)/i);
        const titleMatch = block.match(/- Title:\s*([^\n]+)/i);
        const descMatch = block.match(/- Description:\s*([^\n]+)/i);
        const countMatch = block.match(/- Count:\s*(\d+)/i);
        const cweMatch = block.match(/- CWE:\s*([^\n]+)/i);
        const locationMatch = block.match(/- Location:\s*([^\n]+)/i);
        const fixMatch = block.match(/- Fix:\s*([^\n]+)/i);

        if (typeMatch?.[1] || titleMatch?.[1]) {
          const type =
            (typeMatch?.[1]?.toLowerCase() as VulnerabilityCard["type"]) ||
            "info";
          const title = titleMatch?.[1]?.trim() || "Unknown Vulnerability";
          const description =
            descMatch?.[1]?.trim() || "No description available";
          const count = parseInt(countMatch?.[1] || "1");
          const cwe = cweMatch?.[1]?.trim();
          const location = locationMatch?.[1]?.trim();
          const fix = fixMatch?.[1]?.trim();

          return {
            type,
            title,
            description,
            count: isNaN(count) ? 1 : count,
            cwe,
            location,
            fix,
          };
        }

        return null;
      })
      .filter((v): v is VulnerabilityCard => v !== null);
  } catch (err) {
    console.error("Error parsing vulnerabilities:", err);
    return [];
  }
};

// Component that shows vulnerability insight cards based on the scan
export default function ScanInsights() {
  const { explanation } = useCodeEditorStore();
  const vulnerabilities = parseVulnerabilities(explanation || "");

  if (!explanation) {
    return (
      <div className="relative flex flex-col h-full min-h-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 rounded-xl blur-2xl" />
        <div className="relative flex flex-col flex-1 min-h-0 bg-[#0a0a0a]/90 backdrop-blur rounded-lg shadow-2xl shadow-black/50 border border-white/10 p-4">
          <div className="flex items-center justify-center h-full">
            <p className="text-white/50">
              Run a scan to see vulnerability insights
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 rounded-xl blur-2xl" />
      <div className="relative bg-[#0a0a0a]/90 backdrop-blur rounded-lg shadow-2xl shadow-black/50 border border-white/10 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0a0a0a] ring-1 ring-white/10">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">
                Scan Insights
              </span>
              <div className="text-xs text-white/60">
                {vulnerabilities.length} vulnerabilities found
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {vulnerabilities.map((vuln, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border border-white/10 bg-[#0a0a0a] hover:bg-white/[0.02] transition-colors"
            >
              {/* Header with icon and severity */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getVulnerabilityIcon(vuln.type)}
                  <span className="font-medium text-white capitalize">
                    {vuln.type}
                  </span>
                </div>
                <span className="text-sm text-white/60">{vuln.count}</span>
              </div>

              {/* Main info */}
              <h3 className="text-sm font-medium text-white mb-1">
                {vuln.title}
              </h3>
              <p className="text-xs text-white/60 mb-2">{vuln.description}</p>

              {/* Optional metadata */}
              {vuln.cwe && (
                <p className="text-xs text-white/40 mb-1">CWE: {vuln.cwe}</p>
              )}
              {vuln.location && (
                <p className="text-xs text-white/40 mb-1">
                  Location: {vuln.location}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
