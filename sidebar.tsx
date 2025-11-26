"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  LayoutDashboard,
  MessageSquare,
  Newspaper,
  User2,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { BrandLogo } from "./brand-logo";

const navItems = [
  { label: "대시보드", href: "/app", icon: LayoutDashboard },
  { label: "커뮤니티", href: "/app/community", icon: MessageSquare },
  { label: "뉴스", href: "/app/news", icon: Newspaper },
  { label: "저장됨", href: "/app/saved", icon: Bookmark },
  { label: "프로필", href: "/app/profile", icon: User2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col border-r bg-[var(--surface-muted)]/80 px-2 py-4 shadow-inner">
      <div className="mb-6 flex items-center justify-center">
        <BrandLogo />
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-[var(--surface-card)] text-[var(--text-primary)] shadow-card"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)]/60 p-4 text-xs text-[var(--text-secondary)]">
        <p className="font-semibold text-[var(--text-primary)]">
          실시간 시세 연동 준비 중
        </p>
        <p>공개 API 키를 연결하면 즉시 실데이터로 전환됩니다.</p>
      </div>
    </aside>
  );
}
