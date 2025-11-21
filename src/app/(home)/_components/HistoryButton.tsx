"use client";

import Link from "next/link";
import { History } from "lucide-react";

interface HistoryButtonProps {
  collapsed?: boolean;
}

function HistoryButton({ collapsed = false }: HistoryButtonProps) {
  return (
    <Link
      href="/profile"
      className={`flex items-center gap-3 w-full py-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 text-sm ${
        collapsed ? "justify-center" : "justify-start"
      }`}
    >
      <History className="w-5 h-5" />
      {!collapsed && <span>History</span>}
    </Link>
  );
}

export default HistoryButton;
