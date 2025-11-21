import { SignInButton } from "@clerk/nextjs";
import { LogIn } from "lucide-react";

interface LoginButtonProps {
  collapsed?: boolean;
}

function LoginButton({ collapsed = false }: LoginButtonProps) {
  return (
    <SignInButton mode="modal">
      <button
        className={`flex items-center gap-3 w-full py-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 text-sm ${
          collapsed ? "justify-center" : "justify-start"
        }`}
      >
        <LogIn className="w-5 h-5" />
        {!collapsed && <span>Sign In</span>}
      </button>
    </SignInButton>
  );
}

export default LoginButton;
