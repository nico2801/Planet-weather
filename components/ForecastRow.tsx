"use client";

import type { ForecastDay } from "@/types/planet";
import WeatherIcon from "@/components/WeatherIcon";

/**
 * Ligne de prévision quotidienne — style Apple Weather.
 * Jour | Icône | Barre min-max colorée | Températures.
 */

interface ForecastRowProps {
  item: ForecastDay;
  /** Label calculé du jour (ex: "Ma3") */
  dayLabel: string;
  /** Min globale sur toute la semaine pour normaliser la barre */
  globalMin: number;
  /** Max globale sur toute la semaine */
  globalMax: number;
  color: string;
  colorSecondary: string;
  isFirst: boolean;
}

export default function ForecastRow({
  item,
  dayLabel,
  globalMin,
  globalMax,
  color,
  colorSecondary,
  isFirst,
}: ForecastRowProps) {
  // Calcul de la position relative de la barre de température
  const range = globalMax - globalMin || 1;
  const leftPct = ((item.low - globalMin) / range) * 100;
  const widthPct = ((item.high - item.low) / range) * 100;

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 ${
        !isFirst ? "border-t border-white/5" : ""
      }`}
    >
      {/* Nom du jour */}
      <span className={`w-20 shrink-0 text-sm ${isFirst ? "font-semibold text-white" : "font-medium text-white/60"}`}>
        {isFirst ? "Auj." : dayLabel}
      </span>

      {/* Icône météo */}
      <span className="flex w-8 items-center justify-center">
        <WeatherIcon icon={item.icon} size={24} />
      </span>

      {/* Température basse */}
      <span className="w-10 text-right text-sm text-white/40">{item.low}°</span>

      {/* Barre de température */}
      <div className="relative mx-2 h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="absolute top-0 h-full rounded-full"
          style={{
            left: `${leftPct}%`,
            width: `${Math.max(widthPct, 4)}%`,
            background: `linear-gradient(90deg, ${colorSecondary}, ${color})`,
          }}
        />
      </div>

      {/* Température haute */}
      <span className="w-10 text-sm font-medium text-white">{item.high}°</span>
    </div>
  );
}
