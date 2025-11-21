"use client";

import { Zap } from "lucide-react";
import { SignInButton, useUser } from "@clerk/nextjs";

export default function FreeButton() {
  const { isSignedIn } = useUser();

  if (isSignedIn) return null;

  return (
    <SignInButton mode="modal">
      <button
        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-light tracking-wide
          text-white/90 hover:text-white bg-transparent rounded-lg
          transition-all duration-300 border border-white/10 hover:border-white/20
          backdrop-blur-sm"
      >
        <Zap className="w-4 h-4 text-teal-400 group-hover:text-white transition-colors" />
        Sign Up For Free
      </button>
    </SignInButton>
  );
}
