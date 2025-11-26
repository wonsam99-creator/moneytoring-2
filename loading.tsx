import { LogoSpinner } from "@/components/feedback/logo-spinner";

export default function GlobalLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LogoSpinner message="머니터링 데이터를 불러오는 중입니다" />
    </div>
  );
}
