"use client";

import { useState } from "react";
import EditorPanel from "./_components/EditorPanel";
import Header from "./_components/Header";
import OutputPanel from "./_components/OutputPanel";
import ScanInsights from "./_components/ScanInsights";
import TopBar from "./TopBar";
import Footer from "@/components/Footer";

export default function Home() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    // Outer container: full-screen height with background and sidebar
    <div className="h-screen w-full flex bg-gradient-to-br from-[#121212] to-[#0a0a0a]">
      {/* Left sidebar (collapsible header/nav) */}
      <Header collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Right side: main content area that shifts with sidebar */}
      <div className={`flex-1 flex flex-col h-full transition-all duration-300 ${collapsed ? "pl-14" : "pl-48"}`}>
        <TopBar />

        {/* Main vertical layout fills remaining height */}
        <div className="w-full flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Split editor and output horizontally with custom width ratio */}
          <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-0 flex-1 min-h-0 bg-[#181c1f]">
              {/* Editor Panel (3 parts wide) */}
              <div className="flex flex-col min-h-0 bg-[#181c1f] p-4">
                <div className="flex-1 min-h-0">
                  <EditorPanel />
                </div>
              </div>

              {/* Output Panel  */}
              <div className="flex flex-col min-h-0 bg-[#181c1f] p-4">
                <div className="flex-1 min-h-0">
                  <OutputPanel />
                </div>
              </div>
            </div>

            {/* Scan Insights panel with auto height */}
            <div className="flex flex-col bg-[#181c1f] p-4">
              <div className="flex-1">
                <ScanInsights />
              </div>
            </div>
          </div>
          
          {/* Footer at the bottom */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
