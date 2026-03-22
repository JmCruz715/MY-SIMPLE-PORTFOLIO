"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-6 right-20 bg-transparent border-none w-11 h-11 rounded-full cursor-pointer flex items-center justify-center text-2xl z-[100] animate-fade-rotate hover:scale-[1.15] hover:rotate-[15deg] transition-transform duration-300"
      style={{
        filter: "drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1))",
      }}
    >
      {theme === "dark" ? (
        <Moon className="w-6 h-6 text-[var(--foreground)]" />
      ) : (
        <Sun className="w-6 h-6 text-[var(--foreground)]" />
      )}
    </button>
  );
}
