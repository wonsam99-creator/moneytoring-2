"use client";

type Props = {
  filters: string[];
  active: string[];
  onChange: (next: string[]) => void;
};

export function TagFilterBar({ filters, active, onChange }: Props) {
  const toggle = (value: string) => {
    if (active.includes(value)) {
      onChange(active.filter((item) => item !== value));
    } else {
      onChange([...active, value]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = active.includes(filter);
        return (
          <button
            key={filter}
            type="button"
            onClick={() => toggle(filter)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
              isActive
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--surface)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            #{filter}
          </button>
        );
      })}
    </div>
  );
}
