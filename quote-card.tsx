import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { AssetSummary } from "@/lib/services/types";
import { useCurrencyFormat } from "@/lib/hooks/use-currency-format";
import { BookmarkButton } from "@/components/controls/bookmark-button";
import { ChartFrame } from "./chart-frame";

type Props = {
  asset: AssetSummary;
};

export function QuoteCard({ asset }: Props) {
  const isUp = asset.change >= 0;
  const { format } = useCurrencyFormat();
  const { formatted: priceDisplay } = format(asset.price, asset.currency);
  const { converted: changeDisplay } = format(asset.change, asset.currency);
  const chartData = asset.sparkline.map((value, index) => ({
    time: index,
    value,
  }));

  return (
    <Link
      href={`/app/symbols/${asset.symbol}`}
      className="group flex flex-col gap-4 rounded-3xl border bg-[var(--surface-card)] p-5 shadow-card transition hover:-translate-y-1"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-[var(--text-secondary)]">
            {asset.symbol}
          </p>
          <h3 className="text-xl font-semibold text-[var(--text-primary)]">
            {asset.name}
          </h3>
        </div>
        <BookmarkButton symbol={asset.symbol} />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-3xl font-semibold text-[var(--text-primary)]">
            {priceDisplay}
          </p>
          <p
            className={`mt-1 flex items-center gap-1 text-sm font-semibold ${
              isUp ? "text-green-600" : "text-red-500"
            }`}
          >
            {isUp ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            {changeDisplay.toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })}{" "}
            / {asset.changePercent}%
          </p>
        </div>
      </div>
      <ChartFrame symbol={asset.symbol} data={chartData} height={120} />
      <div className="flex flex-wrap gap-2">
        {asset.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--text-secondary)]"
          >
            #{tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
