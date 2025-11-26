"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import Link from "next/link";
import { searchAssets } from "@/lib/services/assets";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const { data } = useQuery({
    queryKey: ["asset-search", query],
    queryFn: () => searchAssets(query),
    enabled: query.length > 1,
  });

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center rounded-2xl border bg-[var(--surface-card)] px-3 py-2 shadow-sm">
        <Search className="mr-2 h-4 w-4 text-[var(--text-secondary)]" />
        <input
          type="search"
          placeholder="종목명을 검색하세요"
          className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {query.length > 1 && (
        <div className="absolute top-12 z-20 w-full rounded-2xl border bg-[var(--surface-card)] p-2 shadow-card">
          {data && data.length > 0 ? (
            data.map((asset) => (
              <Link
                key={asset.symbol}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
                href={`/app/symbols/${asset.symbol}`}
                onClick={() => setQuery("")}
              >
                <span className="font-medium">{asset.name}</span>
                <span className="text-[var(--text-secondary)]">{asset.symbol}</span>
              </Link>
            ))
          ) : (
            <p className="px-3 py-2 text-sm text-[var(--text-secondary)]">
              검색 결과가 없습니다.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
