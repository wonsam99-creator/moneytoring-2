"use client";

import Image from "next/image";
import Link from "next/link";
import { useAppStore } from "@/lib/store/app-store";

export function BrandLogo() {
  const theme = useAppStore((state) => state.theme);
  const logoSrc = theme === "dark" ? "/logo-dark.svg" : "/logo-light.svg";

  return (
    <Link href="/app" className="flex items-center gap-3">
      <Image
        src={logoSrc}
        alt="Moneytoring"
        width={160}
        height={32}
        className="h-8 w-auto"
        priority
      />
    </Link>
  );
}
