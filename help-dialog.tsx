"use client";

import { useState } from "react";
import { HelpCircle, X } from "lucide-react";
import { GlossaryKey, glossary } from "@/data/glossary";

type Props = {
  terms: GlossaryKey[];
};

export function HelpDialog({ terms }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] p-2 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
        aria-label="투자 용어 도움말 보기"
      >
        <HelpCircle className="h-5 w-5" />
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[80vh] w-full max-w-md overflow-hidden rounded-3xl border bg-[var(--surface-card)] shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                주식 용어 설명
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[var(--surface-border)] p-2 text-[var(--text-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[60vh] space-y-4 overflow-y-auto px-6 py-4 text-sm">
              {terms.map((term) => (
                <div key={term} className="rounded-2xl bg-[var(--surface-muted)]/70 px-4 py-3">
                  <p className="font-semibold text-[var(--text-primary)]">{term}</p>
                  <p className="mt-1 text-[var(--text-secondary)]">{glossary[term]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
