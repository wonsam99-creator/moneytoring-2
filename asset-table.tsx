import Link from "next/link";
import { AssetSummary } from "@/lib/services/types";
import { useCurrencyFormat } from "@/lib/hooks/use-currency-format";
import { BookmarkButton } from "@/components/controls/bookmark-button";

type Props = {
  assets: AssetSummary[];
};

export function AssetTable({ assets }: Props) {
  const { format } = useCurrencyFormat();

  return (
    <div className="overflow-hidden rounded-3xl border bg-[var(--surface-card)] shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-[var(--surface-muted)] text-[var(--text-secondary)]">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">종목</th>
            <th className="px-4 py-3 font-medium">현재가</th>
            <th className="px-4 py-3 font-medium">등락률</th>
            <th className="px-4 py-3 font-medium">시가총액</th>
            <th className="px-4 py-3 font-medium">태그</th>
            <th className="px-4 py-3 font-medium"> </th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => {
            const isUp = asset.change >= 0;
            return (
              <tr
                key={asset.symbol}
                className="border-t border-[var(--surface-border)] text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
              >
                <td className="px-4 py-3">
                  <Link href={`/app/symbols/${asset.symbol}`}>
                    <div>
                      <p className="font-semibold">{asset.name}</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {asset.symbol}
                      </p>
                    </div>
                  </Link>
                </td>
                <td className="px-4 py-3">
                  {format(asset.price, asset.currency).formatted}
                </td>
                <td
                  className={`px-4 py-3 font-semibold ${
                    isUp ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {asset.changePercent}%
                </td>
                <td className="px-4 py-3 text-[var(--text-secondary)]">
                  {format(asset.marketCap, asset.currency).formatted}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    {asset.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--surface-muted)] px-2 py-1 text-xs text-[var(--text-secondary)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <BookmarkButton symbol={asset.symbol} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
