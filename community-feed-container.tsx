"use client";

import { useQuery } from "@tanstack/react-query";
import { RotateCw } from "lucide-react";
import { getCommunityFeed } from "@/lib/services/community";
import { useAutoRefresh } from "@/lib/hooks/use-auto-refresh";
import { CommunityFeed } from "./community-feed";
import { LogoSpinner } from "@/components/feedback/logo-spinner";

export function CommunityFeedContainer() {
  const queryKey = ["community-feed"];
  const { data, isLoading, refetch, dataUpdatedAt } = useQuery({
    queryKey,
    queryFn: getCommunityFeed,
  });
  useAutoRefresh(queryKey, 20000);

  return (
    <div className="rounded-3xl border bg-[var(--surface-card)] p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">커뮤니티 피드</h3>
          <p className="text-xs text-[var(--text-secondary)]">
            {dataUpdatedAt
              ? `업데이트 ${new Date(dataUpdatedAt).toLocaleTimeString()}`
              : "로딩 중..."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
        >
          <RotateCw className="h-4 w-4" />
          새로고침
        </button>
      </div>
      {isLoading && <LogoSpinner message="커뮤니티 데이터를 불러오는 중입니다" />}
      {data ? <CommunityFeed posts={data} /> : null}
    </div>
  );
}
