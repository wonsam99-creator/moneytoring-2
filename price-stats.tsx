'use client';

import { PriceInfo } from "@/lib/services/types";
import { Currency } from "@/lib/store/app-store";
import { useCurrencyFormat } from "@/lib/hooks/use-currency-format";

type Props = {
  data: PriceInfo;
  currency: Currency;
};

export function PriceStats({ data, currency }: Props) {
  const { format } = useCurrencyFormat();
  const rows = [
    { label: "시가", value: data.open },
    { label: "고가", value: data.high },
    { label: "저가", value: data.low },
    { label: "전일 종가", value: data.prevClose },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className="rounded-2xl bg-[var(--surface-muted)]/70 px-4 py-3 text-sm text-[var(--text-secondary)]"
        >
          <p>{row.label}</p>
          <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
            {format(row.value, currency).formatted}
          </p>
        </div>
      ))}
    </div>
  );
}
