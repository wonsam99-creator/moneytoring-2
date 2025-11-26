"use client";

import { useAppStore } from "@/lib/store/app-store";

const palettes = [
  { primaryColor: "#00B2A9", secondaryColor: "rgba(198,246,141,0.3)", background: "transparent" },
  { primaryColor: "#7C3AED", secondaryColor: "rgba(124,58,237,0.3)", background: "transparent" },
  { primaryColor: "#F472B6", secondaryColor: "rgba(244,114,182,0.3)", background: "transparent" },
  { primaryColor: "#38BDF8", secondaryColor: "rgba(56,189,248,0.3)", background: "transparent" },
];

type Props = {
  symbol: string;
};

export function ChartColorPicker({ symbol }: Props) {
  const updateChartPrefs = useAppStore((state) => state.updateChartPrefs);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {palettes.map((palette) => (
        <button
          key={palette.primaryColor}
          type="button"
          style={{
            background: palette.secondaryColor,
            borderColor: palette.primaryColor,
          }}
          onClick={() => updateChartPrefs(symbol, palette)}
          className="h-8 w-8 rounded-full border-2 transition hover:scale-105"
        />
      ))}
    </div>
  );
}
