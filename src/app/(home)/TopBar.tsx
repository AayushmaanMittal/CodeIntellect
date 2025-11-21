import React from "react";

function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#181c1f] px-8 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold tracking-tight text-white">Dashboard</h1>
      {/* Right side actions */}
      <div className="flex items-center gap-4">
      </div>
    </div>
  );
}

export default TopBar; 