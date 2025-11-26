"use client";

import Image from "next/image";
import { Bell } from "lucide-react";
import { SearchBar } from "@/components/controls/search-bar";
import { ThemeToggle } from "@/components/controls/theme-toggle";
import { BrandLogo } from "./brand-logo";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 flex flex-col gap-3 border-b bg-[var(--surface)]/90 px-6 py-4 backdrop-blur">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <BrandLogo />
          <SearchBar />
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-2 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
            <Bell className="h-5 w-5" />
          </button>
          <button className="flex items-center gap-2 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3 py-1.5">
            <Image
              src="https://i.pravatar.cc/80?img=5"
              alt="User avatar"
              width={32}
              height={32}
              className="rounded-full"
            />
            <div className="text-left text-xs">
              <p className="font-semibold text-[var(--text-primary)]">Guest</p>
              <p className="text-[var(--text-secondary)]">@investor</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
