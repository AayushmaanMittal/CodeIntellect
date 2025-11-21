import { Code } from "lucide-react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#181c1f] px-8 py-4 flex items-center justify-between mt-auto">
      <div className="flex items-center gap-2 text-white/60">
        <Code className="w-4 h-4" />
        <span className="text-sm font-light tracking-wide">AI-powered code analysis and understanding</span>
      </div>
      <div className="flex items-center gap-6">
        <Link
          href="/support"
          className="group relative text-sm font-light tracking-wide text-white/60 hover:text-white transition-colors overflow-hidden"
        >
          <span className="relative z-10">Support</span>
        </Link>
        <Link
          href="/privacy"
          className="group relative text-sm font-light tracking-wide text-white/60 hover:text-white transition-colors overflow-hidden"
        >
          <span className="relative z-10">Privacy</span>
        </Link>
        <Link
          href="/terms"
          className="group relative text-sm font-light tracking-wide text-white/60 hover:text-white transition-colors overflow-hidden"
        >
          <span className="relative z-10">Terms</span>
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
