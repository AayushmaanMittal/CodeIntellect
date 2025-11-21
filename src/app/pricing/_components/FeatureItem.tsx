import { Check } from "lucide-react";

const FeatureItem = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-start gap-3 group">
    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:border-white/20 group-hover:bg-white/20 transition-colors">
      <Check className="w-3 h-3 text-white" />
    </div>
    <span className="text-white/60 group-hover:text-white/80 transition-colors">{children}</span>
  </div>
);

export default FeatureItem;