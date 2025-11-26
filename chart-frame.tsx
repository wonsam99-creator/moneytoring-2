"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType, IChartApi } from "lightweight-charts";
import { useAppStore } from "@/lib/store/app-store";

type ChartPoint = {
  time: string | number;
  value: number;
};

type Props = {
  symbol: string;
  data: ChartPoint[];
  height?: number;
};

export function ChartFrame({ symbol, data, height = 240 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi>();
  const prefs = useAppStore((state) => state.chartPrefs[symbol]);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      height,
      layout: {
        background: { type: ColorType.Solid, color: prefs?.background ?? "transparent" },
        textColor: "var(--text-secondary)",
      },
      grid: {
        vertLines: { color: "rgba(255,255,255,0.03)" },
        horzLines: { color: "rgba(255,255,255,0.03)" },
      },
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false },
    });

    const series = chart.addAreaSeries({
      lineColor: prefs?.primaryColor ?? "#00B2A9",
      topColor: prefs?.primaryColor ?? "rgba(0,178,169,0.6)",
      bottomColor: prefs?.secondaryColor ?? "rgba(198,246,141,0.1)",
    });
    series.setData(data);
    chart.timeScale().fitContent();
    chartRef.current = chart;

    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        chart.applyOptions({ width });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [data, height, prefs?.background, prefs?.primaryColor, prefs?.secondaryColor, symbol]);

  return <div ref={containerRef} className="w-full" />;
}
