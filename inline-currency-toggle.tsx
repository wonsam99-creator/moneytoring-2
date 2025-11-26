"use client";
"use client";

import { useAppStore } from "@/lib/store/app-store";
import { cn } from "@/lib/utils/cn";

export function InlineCurrencyToggle() {
  const currency = useAppStore((state) => state.currency);
  const setCurrency = useAppStore((state) => state.setCurrency);

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-1 py-0.5 text-xs font-semibold shadow-sm">
      {(["KRW", "USD"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setCurrency(code)}
          className={cn(
            "rounded-full px-3 py-1 transition",
            currency === code
              ? "bg-[var(--accent)] text-[var(--surface)]"
              : "text-[var(--text-secondary)]"
          )}
        >
          {code === "KRW" ? "₩" : "$"}
        </button>
      ))}
    </div>
  );
}
