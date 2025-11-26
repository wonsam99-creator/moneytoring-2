import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--surface)] text-center text-[var(--text-primary)]">
      <h1 className="text-4xl font-semibold">페이지를 찾을 수 없습니다.</h1>
      <p className="text-[var(--text-secondary)]">
        복제 중인 Moneytoring 경로에는 존재하지 않는 페이지입니다.
      </p>
      <Link
        href="/app"
        className="rounded-full bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-white"
      >
        대시보드로 돌아가기
      </Link>
    </div>
  );
}
