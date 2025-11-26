import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark";
export type Currency = "KRW" | "USD";

export type ChartPrefs = {
  primaryColor: string;
  secondaryColor: string;
  background: string;
};

type AppState = {
  theme: ThemeMode;
  currency: Currency;
  fxRate: number;
  bookmarks: string[];
  chartPrefs: Record<string, ChartPrefs>;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setCurrency: (currency: Currency) => void;
  setFxRate: (fx: number) => void;
  toggleBookmark: (symbol: string) => void;
  updateChartPrefs: (symbol: string, prefs: Partial<ChartPrefs>) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "light",
      currency: "KRW",
      fxRate: 1350,
      bookmarks: [],
      chartPrefs: {},
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setCurrency: (currency) => set({ currency }),
      setFxRate: (fx) => set({ fxRate: fx }),
      toggleBookmark: (symbol) => {
        const hasSymbol = get().bookmarks.includes(symbol);
        set({
          bookmarks: hasSymbol
            ? get().bookmarks.filter((item) => item !== symbol)
            : [...get().bookmarks, symbol],
        });
      },
      updateChartPrefs: (symbol, prefs) => {
        set((state) => ({
          chartPrefs: {
            ...state.chartPrefs,
            [symbol]: {
              primaryColor:
                prefs.primaryColor ??
                state.chartPrefs[symbol]?.primaryColor ??
                "#00B2A9",
              secondaryColor:
                prefs.secondaryColor ??
                state.chartPrefs[symbol]?.secondaryColor ??
                "#C6F68D",
              background:
                prefs.background ??
                state.chartPrefs[symbol]?.background ??
                "transparent",
            },
          },
        }));
      },
    }),
    { name: "moneytoring-app-store" }
  )
);
