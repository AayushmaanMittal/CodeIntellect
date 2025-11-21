"use client";
import Link from "next/link";
import {
  Code,
  MousePointer2,
  ChevronLeft,
  ChevronRight,
  BarChart2,
  ListChecks,
  Settings as SettingsIcon,
} from "lucide-react";
import HeaderProfileBtn from "./HeaderProfileBtn";
import RunButton from "./RunButton";
import HistoryButton from "./HistoryButton";
import { useUser } from "@clerk/nextjs";
import LoginButton from "@/components/LoginButton";

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

function Header({ collapsed, setCollapsed }: HeaderProps) {
  const { isSignedIn } = useUser();

  const buttonClassName = `flex items-center gap-3 w-full py-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 text-sm ${
    collapsed ? "justify-center" : "justify-start"
  }`;

  return (
    <div
      // Sidebar base layout
      className={`fixed top-0 left-0 bottom-0 z-50 bg-[#181c1f] border-r border-white/10 flex flex-col items-center transition-all duration-300 ${collapsed ? "w-14" : "w-48"}`}
    >
      {/* Collapse/Expand Toggle */}
      <button
        className="mt-4 mb-2 p-2 rounded hover:bg-white/10 transition-colors"
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="w-5 h-5 text-white/80" />
        ) : (
          <ChevronLeft className="w-5 h-5 text-white/80" />
        )}
      </button>

      {/* Profile Button */}
      <div className={`w-full ${collapsed ? "flex justify-center" : "px-4"} mb-6`}>
        <HeaderProfileBtn />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 w-full flex flex-col items-center gap-2.5">
        <div className="w-full px-4">
          <RunButton collapsed={collapsed} />
        </div>
        {isSignedIn ? (
          <>
            {[
              { icon: BarChart2, label: "Results" },
              { icon: ListChecks, label: "Rules" },
              { icon: SettingsIcon, label: "Settings" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="w-full px-4">
                <button className={buttonClassName}>
                  <Icon className="w-5 h-5" />
                  {!collapsed && <span>{label}</span>}
                </button>
              </div>
            ))}
            <div className="w-full px-4">
              <HistoryButton collapsed={collapsed} />
            </div>
          </>
        ) : (
          <div className="w-full px-4">
            <LoginButton collapsed={collapsed} />
          </div>
        )}

        {/* Upgrade Link */}
        <div className="w-full px-4">
          <Link
            href="/pricing"
            className={buttonClassName}
          >
            <MousePointer2 className="w-5 h-5" />
            {!collapsed && <span>Upgrade</span>}
          </Link>
        </div>
      </nav>

      {/* App Logo + Label */}
      <div className="mb-6 mt-auto flex flex-col items-center w-full">
        <Link
          href="/"
          className={`flex flex-col items-center gap-1 group relative w-full pb-4 ${
            collapsed ? "" : "pt-2"
          }`}
        >
          <div className="relative p-2 rounded-full border border-white/10 group-hover:border-white/20 transition-colors mx-auto">
            <Code className="w-6 h-6 text-teal-400 group-hover:text-white transition-colors" />
          </div>
          {!collapsed && (
            <div className="relative text-center">
              <span className="block text-md font-light tracking-wide text-white/90 group-hover:text-white transition-colors">
                CodeIntellect
              </span>
              <span className="block text-xs font-light tracking-wider text-white/50">
                RAG-based Vulnerability Analysis
              </span>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

export default Header;
