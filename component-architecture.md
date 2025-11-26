# Component & Data Architecture

## High-Level Structure
- **Framework**: Next.js (App Router) with TypeScript.
- **Styling**: Tailwind CSS + CSS variables for design tokens.
- **State**: Zustand (`useAppStore`) for UI-level state (theme, currency, bookmarks, chart preferences) + TanStack Query for async data management.
- **Mock Data**: MSW-driven REST endpoints mounted under `/api/*` in Next.js; services under `src/lib/services`.

```
src/
  components/
    layout/ (Shell, Header, Sidebar, Toolbar, Footer)
    data/ (QuoteCard, AssetTable, MetricGrid, ChartFrame, NewsList, FeedCard, etc.)
    controls/ (SearchBar, TagFilter, Toggle, Dropdown, Tabs)
    feedback/ (Skeletons, EmptyStates, Toasts, Modal)
  lib/
    store/ (appStore.ts, theme.ts)
    hooks/ (useCurrency, useBookmarks, useAutoRefresh)
    services/ (assets.ts, news.ts, feed.ts, auth.ts mock adapters)
    utils/ (formatMoney, mapApiData)
  mocks/
    handlers.ts, data/*.json
  app/
    layout.tsx (global providers)
    (public)/
      page.tsx (landing clone)
      news/page.tsx, community/page.tsx
    (dashboard)/
      layout.tsx (VSCode-style shell)
      page.tsx (home feed)
      symbols/[symbol]/page.tsx (asset detail)
      saved/page.tsx, profile/page.tsx
    api/
      assets/route.ts, news/route.ts, feed/route.ts etc.
```

## Core Layout Components
1. **`AppProviders`**  
   - Wraps `ThemeProvider`, `QueryClientProvider`, `Zustand` initializers.
2. **`ResponsiveShell`**  
   - Composes `Sidebar` (VSCode nav), `TopBar`, `ContentArea`. Accepts `toolbarItems`, `pageTitle`. Breakpoints align with Figma grid.
3. **`Sidebar`**  
   - Iconic navigation; auto-switch logos (light/dark). Bookmark counter badges.
4. **`TopSearchBar`**  
   - Global search input + actions (theme toggle, currency toggle, profile avatar).

## Data Display Components
| Component | Purpose | Notes |
|-----------|---------|-------|
| `QuoteCard` | Shows primary asset KPIs | Currency aware formatting + sparkline. |
| `MetricGrid` | KPIs grid (PER, ROE, etc.) | Uses design tokens for card surfaces. |
| `TagFilterBar` | Filters by sector, theme | Controlled multi-select chips. |
| `AssetTable` | List view w/ bookmark button | Syncs with `useBookmarks`, currency toggle. |
| `ChartFrame` | TradingView Lightweight chart wrapper | Props for color theme + timeframe tabs. |
| `PriceStats` | 시가/고가/저가 영역 | Shares currency formatter + glossary ties. |
| `NewsList` | Market voices/news feed | Accepts `variant` (compact/full). |
| `CommunityFeed` | Post cards + auto refresh | Hook `useAutoRefresh` handles polling. |
| `EarningsTimeline` | Upcoming events timeline | Currency aware revenue/EPS display. |

## Interaction Components
- `ThemeToggle`: syncs with Zustand `theme` slice; updates CSS vars.
- `CurrencyToggle` / `InlineCurrencyToggle`: sets `currency` slice; `useCurrencyFormat` reads exchange rate from mock service.
- `BookmarkButton`: toggles symbol in store + persists to `localStorage`.
- `ChartColorPicker`: updates chart palette in store, passed to `ChartFrame`.
- `AutoRefreshIndicator`: shows last refresh timestamp, powered by `useAutoRefresh`.
- `HelpDialog`: glossary popover fed by `src/data/glossary.ts`.

## Hooks & State Slices
```ts
interface AppState {
  theme: 'light' | 'dark';
  currency: 'KRW' | 'USD';
  bookmarks: string[];
  chartPrefs: Record<string, ChartPrefs>;
  setTheme(theme): void; toggleTheme(): void;
  setCurrency(currency): void;
  toggleBookmark(symbol): void;
  updateChartPrefs(symbol, partial): void;
}
```
- `useCurrencyFormat().format(value, baseCurrency)` → 공용 환율(기본값 1 USD = 1,350 KRW)을 활용해 문자열/수치 모두 반환.
- `useAutoRefresh(queryKey, intervalMs)` → invalidates TanStack Query to re-fetch feed.

## Data Flow
1. **Fetching**: Pages/components call service functions (`assetService.getDetail(symbol)`), which internally hit `/api/assets/:symbol` (mock). Services return normalized DTOs.
2. **Caching**: TanStack Query caches per resource; `useAutoRefresh` invalidates community query every N seconds.
3. **Presentation**: Components receive DTOs + UI state (theme/currency/bookmarks). Formatters ensure consistent currency display.
4. **User actions**: Buttons trigger Zustand actions (bookmark, theme toggle), which propagate via context and re-render relevant components.

## Mock API Strategy
- Next.js `app/api/*` routes serve JSON derived from `src/mocks/data`.
- MSW intercepts fetch during dev/test to simulate latency/errors.
- Each handler replicates Moneytoring endpoints (search, detail, news, community). Response schema documented in `src/mocks/schema.ts`.
- Easy swap: replace service fetch URLs with real API base URL when available.

## Responsive & Theming
- Tailwind config defines custom colors (`limeLight`, `midnight`, `chart*`), spacing tokens from Figma.
- CSS variables set on `:root`/`.theme-dark`. Components use `bg-surface` etc for easy theme overrides.
- Layout uses CSS grid for cards (auto-fit columns) respecting Figma breakpoints.

## Deployment Notes
- Environment-separated config via `env.mjs` (API base URL, feature flags).
- Vercel build command: `next build`; output `next start`.
- `vercel.json` defines headers/caching for `/api`.
