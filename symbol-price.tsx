"use client";

import { useEffect } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useCurrencyFormat } from "@/lib/hooks/use-currency-format";
import { Currency, useAppStore } from "@/lib/store/app-store";

type Props = {
  price: number;
  change: number;
  changePercent: number;
  currency: Currency;
};

export function SymbolPrice({ price, change, changePercent, currency }: Props) {
  const { format } = useCurrencyFormat();
  const setCurrency = useAppStore((state) => state.setCurrency);
  const isUp = change >= 0;
  const { formatted: priceDisplay } = format(price, currency);
  const { converted: changeDisplay } = format(change, currency);

  useEffect(() => {
    setCurrency(currency);
  }, [currency, setCurrency]);

  return (
    <div>
      <p className="text-4xl font-semibold text-[var(--text-primary)]">
        {priceDisplay}
      </p>
      <p
        className={`mt-1 flex items-center gap-1 text-sm font-semibold ${
          isUp ? "text-green-600" : "text-red-500"
        }`}
      >
        {isUp ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
        {changeDisplay.toLocaleString(undefined, { maximumFractionDigits: 2 })} / {changePercent}%
      </p>
    </div>
  );
}
