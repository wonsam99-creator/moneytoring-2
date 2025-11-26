'use client';

import { useCurrencyFormat } from "@/lib/hooks/use-currency-format";
import { Currency } from "@/lib/store/app-store";

type TimelineItem = {
  period: string;
  revenue: number;
  eps: number;
  currency: Currency;
};

type Props = {
  items: TimelineItem[];
};

export function EarningsTimeline({ items }: Props) {
  const { format } = useCurrencyFormat();

  return (
    <div className="rounded-3xl border bg-[var(--surface-card)] p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        실적 타임라인
      </h3>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <div
            key={item.period}
            className="flex items-center justify-between rounded-2xl bg-[var(--surface-muted)] px-4 py-3 text-sm"
          >
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Period</p>
              <p className="font-semibold text-[var(--text-primary)]">
                {item.period}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[var(--text-secondary)]">Revenue</p>
              <p className="font-semibold text-[var(--text-primary)]">
                {format(item.revenue, item.currency).formatted}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[var(--text-secondary)]">EPS</p>
              <p className="font-semibold text-[var(--text-primary)]">
                {format(item.eps, item.currency).formatted}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
