"use client";

import { useCodeEditorStore } from "@/store/useCodeEditorStore";

export default function FixCodePage() {
  const { fixedCode } = useCodeEditorStore();

  return (
    <div className="p-6 text-white">
      <h1 className="text-xl font-bold mb-4">Fixed Code</h1>
      <pre className="bg-black/30 p-4 rounded text-sm overflow-auto">
        {fixedCode || "No fixed code available."}
      </pre>
    </div>
  );
}
