import Link from "next/link";
import { Code } from "lucide-react";
import HeaderProfileBtn from "@/app/(home)/_components/HeaderProfileBtn";

export default function NavigationHeader() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-16
                 flex items-center justify-between
                 bg-[#181c1f] backdrop-blur-xl px-4
                 border-b border-white/10"
    >
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3 group relative">
          <div
            className="absolute -inset-2 bg-gradient-to-r from-white/20 to-white/20 rounded-lg opacity-0 
              group-hover:opacity-100 transition-all duration-500 blur-xl"
          />

        <div className="relative p-2 rounded-full border border-white/10 group-hover:border-white/20 transition-colors">
          <Code className="w-5 h-5 text-teal-400 group-hover:text-white transition-colors" />
        </div>


          <div className="relative">
            <span className="block text-md font-light tracking-wide text-white/90 group-hover:text-white transition-colors">
              CodeIntellect
            </span>
            <span className="block text-xs font-light tracking-wider text-white/50">
              RAG-based Vulnerability Analysis
            </span>
          </div>
        </Link>
      </div>

      <div className="pl-3 border-l border-white/10">
        <HeaderProfileBtn />
      </div>
    </div>
  );
}
