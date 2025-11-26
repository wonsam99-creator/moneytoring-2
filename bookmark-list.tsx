"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { useAppStore } from "@/lib/store/app-store";

export function BookmarkList() {
  const bookmarks = useAppStore((state) => state.bookmarks);

  if (bookmarks.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed bg-[var(--surface-muted)]/50 p-10 text-center text-[var(--text-secondary)]">
        <AlertCircle className="h-8 w-8" />
        <p>저장된 종목이 없습니다. 종목 카드에서 저장 버튼을 눌러보세요.</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border bg-[var(--surface-card)] p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">저장된 종목</h3>
      <div className="mt-4 space-y-3">
        {bookmarks.map((symbol) => (
          <Link
            key={symbol}
            href={`/app/symbols/${symbol}`}
            className="flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-sm text-[var(--text-primary)] transition hover:border-[var(--surface-border)] hover:bg-[var(--surface-muted)]"
          >
            <span className="font-semibold">{symbol}</span>
            <span className="text-[var(--text-secondary)]">상세 보기 →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
