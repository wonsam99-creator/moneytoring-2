import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import Image from "next/image";
import { CommunityPost } from "@/lib/services/types";

type Props = {
  posts: CommunityPost[];
};

export function CommunityFeed({ posts }: Props) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <article
          key={post.id}
          className="rounded-3xl border bg-[var(--surface-card)] p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-2">
              <Image
                src={post.avatar}
                alt={post.author}
                width={32}
                height={32}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">
                  {post.author}
                </p>
                <p>
                  {formatDistanceToNow(new Date(post.timestamp), {
                    addSuffix: true,
                    locale: ko,
                  })}
                </p>
              </div>
            </div>
            <div className="rounded-full bg-[var(--surface-muted)] px-3 py-1 font-semibold text-[var(--text-primary)]">
              {post.sentiment}
            </div>
          </div>
          <h3 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{post.body}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
            {post.symbols.map((symbol) => (
              <span
                key={symbol}
                className="rounded-full bg-[var(--surface-muted)] px-3 py-1 font-semibold text-[var(--text-primary)]"
              >
                #{symbol}
              </span>
            ))}
            <span>💬 {post.comments}</span>
            <span>👍 {post.likes}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
