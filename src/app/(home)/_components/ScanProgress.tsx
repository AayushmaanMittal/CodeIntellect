"use client";

import { useEffect, useState } from "react";

const scanStages = [
  "Tokenizing input...",
  "Generating embedding...",
  "Searching Pinecone DB...",
  "Running LLM analysis..."
];

const stageDuration = 1700; // 1.7 seconds per stage

export default function ScanProgress() {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % scanStages.length);
    }, stageDuration);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 text-white/80">
      {/* Stage message */}
      <div className="text-sm font-medium animate-pulse">
        {scanStages[currentStage]}
      </div>

      {/* Progress bar */}
      <div className="w-1/2 h-2 bg-white/10 rounded overflow-hidden">
        <div className="h-full bg-gradient-to-r from-gray-500 to-purple-400 animate-progress rounded" />
      </div>
    </div>
  );
}
