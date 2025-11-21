"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function PricingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden">
      {/* Base background */}
      <div className="absolute inset-0 bg-[#181c1f]" />

      {/* Pulsing radial center light */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#181c1f] via-[#181c1f] to-[#181c1f]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)] animate-pulse" />
      </div>

      {/* Animated content */}
      <motion.div style={{ y }} className="absolute inset-0 z-10">
        {/* Blurred orbs */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-teal-400/20 to-teal-400/10 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-teal-400/10 to-teal-400/20 blur-3xl"
          />
        </div>
      </motion.div>
    </div>
  );
}
