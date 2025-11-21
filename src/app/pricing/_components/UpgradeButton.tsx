import { Zap } from "lucide-react";
import Link from "next/link";

export default function UpgradeButton() {
  const CHEKOUT_URL =
    "https://vulnfinder.lemonsqueezy.com/buy/4ebc31d4-3b3e-48ae-ad14-4e0486afe3d7";

  return (
    <Link
      href={CHEKOUT_URL}
      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-light tracking-wide
        text-white/90 hover:text-white bg-transparent rounded-lg
        transition-all duration-300 border border-white/10 hover:border-white/20
        backdrop-blur-sm"
    >
      <Zap className="w-4 h-4 text-teal-400 group-hover:text-white transition-colors" />
      Upgrade to Pro
    </Link>
  );
}
