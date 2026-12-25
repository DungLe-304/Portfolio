"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { toggleTheme, useIsDark } from "@/lib/theme";

// Keeps the browser UI color (theme-color meta) in step with the wall behind the navbar.
const syncThemeColor = () => {
  const wall = getComputedStyle(document.documentElement).getPropertyValue("--wall").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", `rgb(${wall})`);
};

export default function ThemeToggle() {
  const isDark = useIsDark();

  useEffect(syncThemeColor, [isDark]);

  return (
    <button
      type="button"
      data-theme-toggle
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={isDark}
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-control border border-ink/25 text-ink transition-colors duration-fast after:absolute after:-inset-1 hover:border-ink"
    >
      <Moon size={16} aria-hidden="true" className="dark:hidden" />
      <Sun size={16} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
