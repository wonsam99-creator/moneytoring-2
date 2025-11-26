"use client";

import { Moon, Sun } from "lucide-react";
import { useAppStore } from "@/lib/store/app-store";
import { cn } from "@/lib/utils/cn";

export function ThemeToggle() {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex items-center gap-2 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] shadow-sm transition hover:shadow-card"
      aria-label="Toggle theme"
    >
      <span
        className={cn(
          "flex items-center gap-1 rounded-xl px-2 py-1",
          theme === "light"
            ? "bg-[var(--accent-soft)] text-[var(--surface)]"
            : "text-[var(--text-secondary)]"
        )}
      >
        <Sun className="h-4 w-4" />
        Light
      </span>
      <span
        className={cn(
          "flex items-center gap-1 rounded-xl px-2 py-1",
          theme === "dark"
            ? "bg-[var(--accent)] text-[var(--surface)]"
            : "text-[var(--text-secondary)]"
        )}
      >
        <Moon className="h-4 w-4" />
        Dark
      </span>
    </button>
  );
}
