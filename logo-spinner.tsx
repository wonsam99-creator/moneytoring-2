"use client";

import Image from "next/image";
import { useAppStore } from "@/lib/store/app-store";

type Props = {
  message?: string;
};

export function LogoSpinner({ message }: Props) {
  const theme = useAppStore((state) => state.theme);
  const logoSrc = theme === "dark" ? "/logo-dark.svg" : "/logo-light.svg";

  return (
    <div className="flex flex-col items-center gap-3 py-12 text-[var(--text-secondary)]">
      <div className="relative h-16 w-16 animate-logo-spin">
        <Image src={logoSrc} alt="Moneytoring 로고" fill sizes="64px" />
      </div>
      <p className="text-sm font-medium">{message ?? "데이터를 불러오는 중..."}</p>
    </div>
  );
}
