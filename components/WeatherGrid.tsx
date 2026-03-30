"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { PlanetData } from "@/types/planet";
import { getNextSunEvents } from "@/lib/planetary-time";

/** Grille de détails météo — style Apple Weather (cartes individuelles) */

interface WeatherGridProps {
  planet: PlanetData;
}

interface DetailCardProps {
  icon: string;
  label: string;
  value: string;
  detail?: string;
  index: number;
}

function DetailCard({ icon, label, value, detail, index }: DetailCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3 + index * 0.05 }}
      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
    >
      <span className="text-xs font-medium uppercase tracking-wider text-white/40">
        {icon} {label}
      </span>
      <div className="mt-2">
        <p className="text-xl font-semibold text-white">{value}</p>
        {detail && (
          <p className="mt-1 text-xs text-white/40">{detail}</p>
        )}
      </div>
    </motion.div>
  );
}

export default function WeatherGrid({ planet }: WeatherGridProps) {
  const [sunriseValue, setSunriseValue] = useState(planet.sunrise);
  const [sunriseDetail, setSunriseDetail] = useState<string | undefined>();
  const [sunsetValue, setSunsetValue] = useState(planet.sunset);
  const [sunsetDetail, setSunsetDetail] = useState<string | undefined>();

  useEffect(() => {
    // Le Soleil n'a pas de lever/coucher
    if (planet.slug === "soleil") return;

    function compute() {
      const events = getNextSunEvents(
        planet.dayLengthInEarthDays,
        planet.yearLengthInEarthDays,
        planet.referenceLocalHour,
      );
      setSunriseValue(events.sunrise.countdown);
      setSunriseDetail(events.sunrise.gmtDate);
      setSunsetValue(events.sunset.countdown);
      setSunsetDetail(events.sunset.gmtDate);
    }

    compute();
    const interval = setInterval(compute, 60_000);
    return () => clearInterval(interval);
  }, [planet]);

  const cards = [
    { icon: "💨", label: "Vent", value: planet.wind },
    { icon: "🌡️", label: "Jour / Nuit", value: planet.feelsLike },
    { icon: "🔵", label: "Pression", value: planet.pressure },
    { icon: "☀️", label: "UV", value: planet.uv },
    { icon: "💧", label: "Humidité", value: planet.humidity },
    { icon: "👁️", label: "Visibilité", value: planet.visibility },
    { icon: "🌅", label: "Lever", value: sunriseValue, detail: sunriseDetail },
    { icon: "🌇", label: "Coucher", value: sunsetValue, detail: sunsetDetail },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {cards.map((card, i) => (
        <DetailCard
          key={card.label}
          icon={card.icon}
          label={card.label}
          value={card.value}
          index={i}
        />
      ))}
    </div>
  );
}
