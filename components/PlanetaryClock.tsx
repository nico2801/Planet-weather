"use client";

import { useState, useEffect } from "react";
import type { PlanetData } from "@/types/planet";
import {
  getPlanetaryTime,
  getSeasonInfo,
  getMoonPhaseInfo,
  getLocalHour,
  type PlanetaryTime,
  type SeasonInfo,
  type MoonPhaseInfo,
} from "@/lib/planetary-time";

interface Props {
  planet: PlanetData;
}

export default function PlanetaryClock({ planet }: Props) {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<PlanetaryTime | null>(null);
  const [season, setSeason] = useState<SeasonInfo | null>(null);
  const [moonPhase, setMoonPhase] = useState<MoonPhaseInfo | null>(null);
  const [localH, setLocalH] = useState(0);

  // Pas d'année/jour pour la Lune et le Soleil (pas de sens orbital propre)
  const hideYearDay = planet.slug === "lune" || planet.slug === "soleil";

  useEffect(() => {
    const compute = () => {
      setTime(
        getPlanetaryTime(
          planet.dayLengthInEarthDays,
          planet.yearLengthInEarthDays,
        ),
      );
      setSeason(
        getSeasonInfo(
          planet.referenceLs,
          planet.yearLengthInEarthDays,
          planet.axialTilt,
        ),
      );
      setLocalH(
        getLocalHour(
          planet.dayLengthInEarthDays,
          planet.yearLengthInEarthDays,
          planet.referenceLocalHour,
        ),
      );
      if (planet.slug === "lune") {
        setMoonPhase(getMoonPhaseInfo());
      }
    };

    compute();
    setMounted(true);

    const id = setInterval(compute, 10_000);
    return () => clearInterval(id);
  }, [
    planet.dayLengthInEarthDays,
    planet.yearLengthInEarthDays,
    planet.referenceLs,
    planet.axialTilt,
    planet.referenceLocalHour,
    planet.slug,
  ]);

  // Placeholder SSR (évite le mismatch d'hydratation)
  if (!mounted || !time || !season) {
    return <div className="mt-3 h-10" aria-hidden />;
  }

  const hh = String(Math.floor(localH)).padStart(2, "0");
  const mm = String(Math.floor((localH % 1) * 60)).padStart(2, "0");

  return (
    <div className="mt-3 flex flex-col items-center gap-1">
      <p className="flex items-center gap-2 text-[13px] font-semibold tracking-wide text-white/50">
        {!hideYearDay && (
          <>
            <span>🗓️ An {time.year.toLocaleString()}</span>
            {time.daysInYear > 1 && (
              <>
                <span className="text-white/20">·</span>
                <span>
                  J {time.day}/{time.daysInYear}
                </span>
              </>
            )}
            <span className="text-white/20">·</span>
          </>
        )}
        <span>
          🕐 {hh}h{mm}
        </span>
      </p>
      {moonPhase ? (
        <p className="text-[12px] font-medium text-white/35">
          {moonPhase.emoji} {moonPhase.name} — {Math.round(moonPhase.illumination * 100)}% · J+{moonPhase.ageDays}
        </p>
      ) : season.name !== "Aucune saison" ? (
        <p className="text-[12px] font-medium text-white/35">
          {season.emoji} {season.name} (Ls {Math.round(season.ls)}°)
        </p>
      ) : null}
    </div>
  );
}
