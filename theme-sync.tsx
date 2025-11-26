"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { useAppStore, ThemeMode } from "@/lib/store/app-store";

export function ThemeSync() {
  const theme = useAppStore((state) => state.theme);
  const setThemeInStore = useAppStore((state) => state.setTheme);
  const { theme: systemTheme, setTheme } = useTheme();

  useEffect(() => {
    if (theme && theme !== systemTheme) {
      setTheme(theme);
    }
  }, [setTheme, systemTheme, theme]);

  useEffect(() => {
    if (systemTheme && systemTheme !== theme) {
      setThemeInStore(systemTheme as ThemeMode);
    }
  }, [setThemeInStore, systemTheme, theme]);

  return null;
}
