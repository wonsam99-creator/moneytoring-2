import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import { NewsItem } from "@/lib/services/types";

type Props = {
  items: NewsItem[];
  variant?: "compact" | "full";
};

const sentimentColor = {
  bullish: "text-green-600",
  bearish: "text-red-500",
  neutral: "text-[var(--text-secondary)]",
};

export function NewsList({ items, variant = "full" }: Props) {
  return (
    <div
      className={`rounded-3xl border bg-[var(--surface-card)] ${
        variant === "compact" ? "p-4" : "p-6"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">
          마켓보이스
        </h3>
        <p className="text-xs text-[var(--text-secondary)]">
          {items.length}개 업데이트
        </p>
      </div>
      <div className="mt-4 space-y-4">
        {items.map((news) => (
          <article
            key={news.id}
            className="rounded-2xl border border-transparent bg-[var(--surface-muted)]/50 p-4 transition hover:border-[var(--surface-border)]"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
              <span>{news.source}</span>
              <span>
                {formatDistanceToNow(new Date(news.timestamp), {
                  addSuffix: true,
                  locale: ko,
                })}
              </span>
            </div>
            <h4 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
              {news.title}
            </h4>
            {variant === "full" && (
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {news.excerpt}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`rounded-full px-2 py-1 text-[var(--surface)] ${sentimentColor[news.sentiment]}`}
              >
                {news.sentiment}
              </span>
              {news.symbolTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--surface-card)] px-2 py-1 text-[var(--text-secondary)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
