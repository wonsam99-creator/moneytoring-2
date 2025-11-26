"use client";

import { useMemo, useState } from "react";
import { AssetSummary } from "@/lib/services/types";
import { TagFilterBar } from "@/components/controls/tag-filter-bar";
import { QuoteCard } from "./quote-card";
import { AssetTable } from "./asset-table";

type Props = {
  assets: AssetSummary[];
};

export function AssetFilterPanel({ assets }: Props) {
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const tags = useMemo(() => {
    return Array.from(new Set(assets.flatMap((asset) => asset.tags)));
  }, [assets]);

  const filtered = useMemo(() => {
    if (activeTags.length === 0) return assets;
    return assets.filter((asset) =>
      activeTags.every((tag) => asset.tags.includes(tag))
    );
  }, [activeTags, assets]);

  return (
    <div className="space-y-6">
      <TagFilterBar filters={tags} active={activeTags} onChange={setActiveTags} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.slice(0, 3).map((asset) => (
          <QuoteCard key={asset.symbol} asset={asset} />
        ))}
      </div>
      <AssetTable assets={filtered} />
    </div>
  );
}
