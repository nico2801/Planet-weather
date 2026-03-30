"use client";

import { useState, useEffect } from "react";
import type { ForecastDay } from "@/types/planet";
import ForecastRow from "@/components/ForecastRow";

const JOURS_FR = ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."];

interface Props {
  forecast: ForecastDay[];
  color: string;
  colorSecondary: string;
}

export default function ForecastSection({
  forecast,
  color,
  colorSecondary,
}: Props) {
  const [labels, setLabels] = useState<string[]>([]);

  useEffect(() => {
    const today = new Date();
    setLabels(
      forecast.map((_, i) => {
        const d = new Date(today);
        d.setDate(d.getDate() + i);
        return JOURS_FR[d.getDay()];
      }),
    );
  }, [forecast]);

  const globalMin = Math.min(...forecast.map((f) => f.low));
  const globalMax = Math.max(...forecast.map((f) => f.high));

  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="border-b border-white/10 px-4 py-2">
        <p className="text-xs font-medium uppercase tracking-wider text-white/40">
          📅 Prévisions à 7 jours terrestres
        </p>
      </div>
      {forecast.map((item, i) => (
        <ForecastRow
          key={i}
          item={item}
          dayLabel={labels[i] ?? "…"}
          globalMin={globalMin}
          globalMax={globalMax}
          color={color}
          colorSecondary={colorSecondary}
          isFirst={i === 0}
        />
      ))}
    </div>
  );
}
