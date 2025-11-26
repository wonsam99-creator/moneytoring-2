import { Metric } from "@/lib/services/types";

type Props = {
  metrics: Metric[];
};

export function MetricGrid({ metrics }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-3xl border bg-[var(--surface-card)] p-4 text-sm shadow-sm"
        >
          <p className="text-[var(--text-secondary)]">{metric.label}</p>
          <p className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">
            {metric.value}
          </p>
          {metric.delta ? (
            <p
              className={`mt-1 text-xs font-medium ${
                metric.trend === "down"
                  ? "text-red-500"
                  : metric.trend === "up"
                  ? "text-green-600"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {metric.delta}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
