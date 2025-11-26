"use client";

import { Bookmark } from "lucide-react";
import { useAppStore } from "@/lib/store/app-store";
import { cn } from "@/lib/utils/cn";

type Props = {
  symbol: string;
};

export function BookmarkButton({ symbol }: Props) {
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const isActive = bookmarks.includes(symbol);

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(symbol)}
      className={cn(
        "flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-medium transition",
        isActive
          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--surface)]"
          : "text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
      )}
    >
      <Bookmark className={cn("h-4 w-4", isActive && "fill-current")} />
      저장
    </button>
  );
}
