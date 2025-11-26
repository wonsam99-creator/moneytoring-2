import { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  toolbar?: ReactNode;
};

export function PageHeader({ title, description, toolbar }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-3xl border bg-[var(--surface-card)]/70 p-6 shadow-card md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{description}</p>
        ) : null}
      </div>
      {toolbar ? <div className="flex flex-wrap gap-3">{toolbar}</div> : null}
    </div>
  );
}
