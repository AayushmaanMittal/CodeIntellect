"use client";
import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import { useEffect, useRef, useState } from "react";
import { LANGUAGE_CONFIG } from "../_constants";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronDownIcon, Lock, MousePointer2 } from "lucide-react";
import useMounted from "@/hooks/useMounted";


// Component to select programming language
// Premium access controlled
function LanguageSelector({ hasAccess }: { hasAccess: boolean }) {
  // State management
  const [isOpen, setIsOpen] = useState(false);
  const mounted = useMounted();

  // Get current language and setter from global store
  const { language, setLanguage } = useCodeEditorStore();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentLanguageObj = LANGUAGE_CONFIG[language];

  // Handle click outside dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle language selection with access check
  const handleLanguageSelect = (langId: string) => {
    if (!hasAccess && langId !== "javascript") return;

    setLanguage(langId);
    setIsOpen(false);
  };

  if (!mounted) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Main dropdown button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group relative flex items-center gap-2.5 px-3.5 py-1.5 bg-[#0a0a0a] 
      rounded-full transition-all 
       duration-200 border border-white/10 hover:border-white/20 text-sm font-light
       ${!hasAccess && language !== "javascript" ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {/* Decorative gradient background */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 
        rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          aria-hidden="true"
        />



        {/* Language name */}
        <span className="text-white/80 min-w-[80px] text-left group-hover:text-white transition-colors">
          {currentLanguageObj.label}
        </span>

        {/* Dropdown arrow */}
        <ChevronDownIcon
          className={`size-4 text-white/60 transition-all duration-300 group-hover:text-white/80
            ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown menu with animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-64 bg-[#0a0a0a]/95 backdrop-blur-xl
           rounded-xl border border-white/10 shadow-2xl py-2 z-50"
          >
            {/* Dropdown header */}
            <div className="px-3 pb-2 mb-2 border-b border-white/10">
              <p className="text-[11px] font-medium text-white/60">
                Select Language
              </p>
            </div>

            {/* Language list with scroll */}
            <div className="max-h-[280px] overflow-y-auto overflow-x-hidden">
              {Object.values(LANGUAGE_CONFIG).map((lang, index) => {
                const isLocked = !hasAccess && lang.id !== "javascript";

                return (
                  <motion.div
                    key={lang.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative group px-2"
                  >
                    {/* Language option button */}
                    <button
                      className={`
                      relative w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
                      ${language === lang.id ? "bg-white/10 text-white" : "text-white/80"}
                      ${isLocked ? "opacity-50" : "hover:bg-white/10"}
                    `}
                      onClick={() => handleLanguageSelect(lang.id)}
                      disabled={isLocked}
                    >
                      {/* Hover effect decorator */}
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/5 rounded-lg 
                      opacity-0 group-hover:opacity-100 transition-opacity"
                      />

                      {/* Language icon container */}
                      <div
                        className={`
                         relative size-7 rounded-lg p-1.5 group-hover:scale-110 transition-transform
                         ${language === lang.id ? "bg-white/10" : "bg-white/10"}
                       `}
                      >
                        <div
                          className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/10 rounded-lg 
                        opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                        <Image
                          width={20}
                          height={20}
                          src={lang.logoPath}
                          alt={`${lang.label} logo`}
                          className="w-full h-full object-contain relative z-10 rounded-sm"
                        />
                      </div>

                      {/* Language name */}
                      <span className="flex-1 text-left text-[11px] group-hover:text-white transition-colors">
                        {lang.label}
                      </span>

                      {/* Selected language indicator */}
                      {language === lang.id && (
                        <motion.div
                          className="absolute inset-0 border-2 border-white/20 rounded-lg"
                          transition={{
                            type: "spring",
                            bounce: 0.2,
                            duration: 0.6,
                          }}
                        />
                      )}

                      {isLocked ? (
                        <Lock className="w-3.5 h-3.5 text-white/40" />
                      ) : (
                        language === lang.id && (
                          <MousePointer2 className="w-3.5 h-3.5 text-white animate-pulse" />
                        )
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default LanguageSelector;
