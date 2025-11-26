import { useMemo } from "react";
import { useAppStore, Currency } from "@/lib/store/app-store";

function convertAmount(value: number, from: Currency, to: Currency, fx: number) {
  if (from === to) return value;
  if (from === "USD" && to === "KRW") {
    return value * fx;
  }
  if (from === "KRW" && to === "USD") {
    return value / fx;
  }
  return value;
}

export function useCurrencyFormat() {
  const currency = useAppStore((state) => state.currency);
  const fxRate = useAppStore((state) => state.fxRate);

  const formatters = useMemo(
    () => ({
      KRW: new Intl.NumberFormat("ko-KR", {
        style: "currency",
        currency: "KRW",
        maximumFractionDigits: 0,
      }),
      USD: new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }),
    }),
    []
  );

  function format(value: number, baseCurrency: Currency) {
    const converted = convertAmount(value, baseCurrency, currency, fxRate);
    return {
      formatted: formatters[currency].format(converted),
      converted,
    };
  }

  return {
    currency,
    fxRate,
    format,
    convertAmount: (value: number, from: Currency, to: Currency) =>
      convertAmount(value, from, to, fxRate),
  };
}
