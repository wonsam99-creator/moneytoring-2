import Link from "next/link";

const features = [
  {
    title: "실시간 종목 심층 분석",
    description: "차트, 실적, 멀티플을 한 화면에 집약하여 Moneytoring의 데이터 흐름을 그대로 재현했습니다.",
  },
  {
    title: "커뮤니티 & 뉴스",
    description: "시장 참가자들의 의견과 주요 뉴스를 스트림 형태로 통합.",
  },
  {
    title: "멀티 디바이스 대응",
    description: "모바일/데스크탑에서 동일한 경험을 제공하는 반응형 설계.",
  },
];

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-[var(--text-secondary)]">
          Moneytoring Replica
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-[var(--text-primary)] md:text-6xl">
          AI 투자 인사이트를
          <span className="block text-[var(--accent)]">새로운 Lime Studio에서</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
          Moneytoring.ai의 모든 정보 구조를 그대로 재현하고, 라임톤 라이트모드 및 VSCode 다크모드 감성으로
          리디자인한 프로덕션 레벨 데모입니다.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/app"
            className="rounded-full bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-white shadow-card"
          >
            데모 대시보드 열기
          </Link>
          <a
            href="https://www.moneytoring.ai/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--surface-border)] px-8 py-3 text-sm font-semibold text-[var(--text-primary)]"
          >
            원본 사이트 살펴보기
          </a>
        </div>
      </header>
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-3xl border bg-[var(--surface-card)] p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">{feature.title}</h3>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">{feature.description}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-3xl border bg-[var(--surface-card)] p-10 text-center shadow-card">
        <p className="text-sm uppercase tracking-[0.4em] text-[var(--text-secondary)]">Deployment Target</p>
        <h2 className="mt-4 text-3xl font-semibold text-[var(--text-primary)]">Vercel · Next.js 15 · TradingView</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-[var(--text-secondary)]">
          프론트엔드와 API 모듈은 Mock 데이터로 시작하지만 공개 API로 쉽게 교체할 수 있게 설계했습니다.
        </p>
      </section>
    </div>
  );
}
