"use client";

import { useAppStore } from "@/lib/store/app-store";
import { cn } from "@/lib/utils/cn";

const currencies: Array<"KRW" | "USD"> = ["KRW", "USD"];

export function CurrencyToggle() {
  const currency = useAppStore((state) => state.currency);
  const setCurrency = useAppStore((state) => state.setCurrency);

  return (
    <div className="inline-flex items-center rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-medium shadow-sm">
      {currencies.map((code) => (
        <button
          key={code}
          type="button"
          className={cn(
            "rounded-2xl px-3 py-2 transition",
            currency === code
              ? "bg-[var(--accent)] text-[var(--surface)]"
              : "text-[var(--text-secondary)]"
          )}
          onClick={() => setCurrency(code)}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
