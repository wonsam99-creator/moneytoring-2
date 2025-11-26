# Moneytoring Replica · Lime Studio

Next.js 15 + Tailwind CSS 앱으로 Moneytoring.ai의 정보 구조와 기능을 그대로 재현한 뒤, Lime톤 라이트모드/VSCode 다크모드 기반 UI와 신규 기능(테마·통화 토글, 북마크, 커뮤니티 자동 리프레시, 차트 색상 커스텀)을 적용했습니다.

## Tech Stack
- **Framework**: Next.js (App Router, TypeScript)
- **UI**: Tailwind CSS, custom CSS variables for light/dark themes, Figma Lime톤 시안 반영
- **State**: Zustand (theme, currency, bookmarks, chart preferences) + TanStack Query (data fetching, polling)
- **Charts**: TradingView Lightweight Charts
- **Mock API**: Next.js Route Handlers + `src/mocks/*` data + MSW-ready handlers

## UX Highlights
- VSCode 감성 사이드바/탑바, Lime톤 라이트 & Midnight 다크 테마(로컬 저장 및 로고 스위칭)
- 통화 토글 (₩ / $) 공유 상태로 Quote/Detail/표 전체에 적용 → 환율 API 전환 용이
- 종목 상세 가격 영역에 전용 통화 토글 + 투자 용어 도움말 모달 (`src/data/glossary.ts`)
- Moneytoring 로고 회전 로딩 컴포넌트(`LogoSpinner`)를 글로벌 `loading.tsx`와 주요 데이터 섹션에서 사용

## Project Structure
```
src/
  app/
    (public)        → Moneytoring 마케팅 페이지 클론
    (dashboard)     → /app, /app/community, /app/news, /app/saved, /app/profile, /app/symbols/[symbol]
    api/*           → 종목/뉴스/커뮤니티 mock REST 엔드포인트
  components/
    layout          → AppShell, Sidebar, TopBar, PageHeader 등
    data            → QuoteCard, AssetTable, ChartFrame, NewsList, CommunityFeed 등
    controls        → SearchBar, Theme/Currency toggle, Bookmark 버튼, 차트 컬러 픽커
    providers       → AppProviders (Theme + React Query + Zustand sync)
  lib/
    services        → fetch 어댑터 (assets/news/community) + 타입 정의
    store           → Zustand app store
    hooks           → 통화 포맷, 자동 리프레시
    utils           → `cn` helper
  mocks/
    data/*.ts       → 종목/뉴스/커뮤니티 샘플 데이터
    handlers.ts     → MSW 핸들러 (테스트/스토리북에서 재사용 가능)
docs/
  component-architecture.md
```

## Available Scripts
```bash
npm run dev     # 로컬 개발 (http://localhost:3000)
npm run lint    # ESLint (Next.js core-web-vitals 규칙)
npm run build   # 프로덕션 빌드 → Vercel 배포 동일
npm start       # build 후 프로덕션 모드 실행
```

## Mock API → 실 API 전환 방법
1. `src/lib/services/*`에서 base URL(`NEXT_PUBLIC_API_BASE_URL`) 환경변수를 사용하도록 되어 있으므로 `.env`에 실제 API 엔드포인트를 정의합니다.
2. `src/app/api/*` 라우트 대신 외부 API를 호출하도록 services를 교체하거나, 서버 액션에서 실제 데이터를 proxy하면 됩니다.
3. 필요 시 `src/mocks/handlers.ts`를 Storybook/Test Runner에서 그대로 사용하여 offline 모드 유지 가능.

## Deployment
- 기본 배포 대상: **Vercel**
- `npm run build` → `next build`
- `NEXT_PUBLIC_API_BASE_URL` 를 Vercel Project 환경변수로 지정하면 mock → 실제 API 스위치 가능

## Next Steps
1. 사용자 제공 Figma 토큰(컬러/spacing/컴포넌트)을 `tailwind.config.ts` 및 CSS 변수에 반영
2. 추가 기능 요구사항을 `src/lib/store` 슬라이스로 확장하면 유지보수 용이
3. 필요 시 Supabase/Express 백엔드 연결을 위해 services 계층만 교체
