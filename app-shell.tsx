import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { TopBar } from "./top-bar";

type Props = {
  children: ReactNode;
};

export function AppShell({ children }: Props) {
  return (
    <div className="flex min-h-screen bg-[var(--surface)] text-[var(--text-primary)]">
      <div className="hidden w-64 lg:block">
        <Sidebar />
      </div>
      <div className="flex flex-1 flex-col">
        <TopBar />
        <main className="flex-1 px-6 pb-12 pt-6">{children}</main>
      </div>
    </div>
  );
}
