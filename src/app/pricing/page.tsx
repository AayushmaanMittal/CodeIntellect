import { currentUser } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../convex/_generated/api";
import ProPlanView from "./_components/ProPlanView";
import NavigationHeader from "@/components/NavigationHeader";
import { Check, ShieldCheck, RefreshCcw, Bug, FileSearch2 } from "lucide-react";
import UpgradeButton from "./_components/UpgradeButton";
import PricingBackground from "./_components/PricingBackground";
import FreeButton from "./_components/FreeButton";
import ScrollIndicator from "./_components/ScrollIndicator";
import ScrollAnimation from "./_components/ScrollAnimation";

const FEATURES = [
  {
    label: "Context-Aware Detection",
    desc: "Leverages a Retrieval-Augmented Generation pipeline to combine static analysis with LLM-powered contextual insights.",
    icon: ShieldCheck,
  },
  {
    label: "Semantic Vulnerability Matching",
    desc: "Detects subtle flaws by comparing code embeddings using a vector database trained on real-world vulnerabilities across 9 languages.",
    icon: RefreshCcw,
  },
  {
    label: "Comprehensive Vulnerability Coverage",
    desc: "Scans for injection flaws, insecure function usage, hardcoded credentials, unsafe imports, and misconfigurations across your codebase.",
    icon: Bug,
  },
  {
    label: "Multi-Language Static Analysis",
    desc: "Built on UniXcoder embeddings, CodeIntellect understands syntax and semantics in JavaScript, Python, C++, Go, Java, and more.",
    icon: FileSearch2,
  },
];

async function PricingPage() {
  const user = await currentUser();
  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
  const convexUser = await convex.query(api.users.getUser, {
    userId: user?.id || "",
  });

  if (convexUser?.isPro) return <ProPlanView />;

  return (
    <div className="relative min-h-screen bg-[#181c1f] selection:bg-white/20 selection:text-white overflow-hidden">
      <PricingBackground />
      <NavigationHeader />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-8 sm:px-12 md:px-16 lg:px-24 xl:px-32">
          <div className="max-w-5xl mx-auto text-center">
            <ScrollAnimation>
              <div className="relative inline-block">
                <div className="absolute -inset-px bg-gradient-to-r from-teal-400/20 to-teal-400/20 blur-xl opacity-10" />
                <h1 className="relative text-3xl md:text-4xl lg:text-5xl font-light tracking-wide bg-gradient-to-r from-white to-white/80 text-transparent bg-clip-text mb-6">
                  Semantic Vulnerability Detection<br />
                  Powered by AI
                </h1>
              </div>
            </ScrollAnimation>
            <ScrollAnimation className="delay-200">
              <p className="text-sm text-white/60 max-w-2xl mx-auto tracking-wide">
                CodeIntellect is an intelligent static analysis tool that uses UniXcoder embeddings and a Retrieval-Augmented Generation (RAG) approach to detect vulnerabilities across multiple programming languages. By comparing your code to thousands of real-world insecure examples stored in a vector database, CodeIntellect surfaces hard-to-find issues and enriches results with LLM-based explanations, CWE classification, and suggested remediations.
              </p>
            </ScrollAnimation>
          </div>
          <div className="absolute bottom-8 w-full">
            <ScrollAnimation className="delay-500">
              <ScrollIndicator />
            </ScrollAnimation>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative min-h-screen bg-gradient-to-b from-[#181c1f] to-[#1a1f23] flex flex-col items-center justify-center px-8 sm:px-12 md:px-16 lg:px-24 xl:px-32">
          <div className="max-w-5xl mx-auto">
            <ScrollAnimation>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {FEATURES.map((feature, index) => (
                  <ScrollAnimation key={feature.label} className={`delay-${index * 100}`}>
                    <div
                      className="group relative bg-[#181c1f] backdrop-blur-sm rounded-lg p-4 hover:transform hover:scale-[1.02] transition-all duration-300 border border-white/10"
                    >
                      <div className="relative">
                        <div className="w-10 h-10 rounded-lg bg-[#181c1f] flex items-center justify-center mb-3 border border-white/10 group-hover:border-teal-400/20">
                          <feature.icon className="w-5 h-5 text-teal-400 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-sm font-light tracking-wide text-white/90 group-hover:text-white transition-colors mb-1">{feature.label}</h3>
                        <p className="text-xs font-light tracking-wide text-white/50">{feature.desc}</p>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </ScrollAnimation>
          </div>
          <div className="absolute bottom-8 w-full">
            <ScrollAnimation className="delay-500">
              <ScrollIndicator />
            </ScrollAnimation>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="relative min-h-screen bg-gradient-to-b from-[#1a1f23] to-[#181c1f] flex flex-col items-center justify-center px-8 sm:px-12 md:px-16 lg:px-24 xl:px-32">
          <div className="max-w-5xl mx-auto">
            <ScrollAnimation>
              <div className="text-center mb-12">
                <h2 className="text-xl font-light tracking-wide text-white/90">
                  Choose Your Access Level
                </h2>
                <p className="mt-4 text-xs font-light tracking-wide text-white/50 max-w-xl mx-auto">
                  Free users can scan up to 200 lines of JavaScript. Pro users unlock file and folder uploads, multi-language support, and enhanced scanning features.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation className="delay-200">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
                <div className="relative p-6 rounded-lg bg-[#181c1f] backdrop-blur-sm border border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-lg" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-light tracking-wide text-white/90">Free</h3>
                    <p className="mt-2 text-xs font-light tracking-wide text-white/50">Try the scanner with basic limits</p>
                    <div className="mt-6">
                      <span className="text-2xl font-light tracking-wide text-white/90">$0</span>
                      <span className="text-white/50">/month</span>
                    </div>
                    <ul className="mt-6 space-y-3 text-xs">
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>200-line scan limit</span>
                      </li>
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>JavaScript only</span>
                      </li>
                    </ul>
                    <div className="mt-6">
                      <FreeButton />
                    </div>
                  </div>
                </div>

                <div className="relative p-6 rounded-lg bg-[#181c1f] backdrop-blur-sm border border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-400/10 to-transparent rounded-lg" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-light tracking-wide text-white/90">Pro</h3>
                    <p className="mt-2 text-xs font-light tracking-wide text-white/50">Advanced scanning & language support</p>
                    <div className="mt-6">
                      <span className="text-2xl font-light tracking-wide text-white/90">$29</span>
                      <span className="text-white/50"> Lifetime Access</span>
                    </div>
                    <ul className="mt-6 space-y-3 text-xs">
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>Unlimited scan size</span>
                      </li>
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>Upload files & folders</span>
                      </li>
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>Multi-language support</span>
                      </li>
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>Detects insecure APIs & secrets</span>
                      </li>
                      <li className="flex items-center text-white/70">
                        <Check className="w-4 h-4 text-teal-400 mr-2" />
                        <span>Highlights unsafe functions</span>
                      </li>
                    </ul>
                    <div className="mt-6">
                      <UpgradeButton />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PricingPage;
