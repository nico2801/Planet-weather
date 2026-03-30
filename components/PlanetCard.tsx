"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { PlanetData } from "@/types/planet";
import PlanetaryClock from "@/components/PlanetaryClock";
import {
  getSeasonInfo,
  getCurrentTemp,
  getMoonPhaseInfo,
  getLocalHour,
} from "@/lib/planetary-time";

/**
 * En-tête météo principale — style Apple Weather.
 * Température calculée dynamiquement : cycle diurne + saison courante.
 * Mise à jour toutes les 10 secondes (même cadence que l'horloge planétaire).
 */

// Corps sans atmosphère : pic thermique à midi local (pas de décalage atmo.)
const AIRLESS_SLUGS = new Set(["mercure", "lune", "pluton"]);

interface PlanetCardProps {
  planet: PlanetData;
}

export default function PlanetCard({ planet }: PlanetCardProps) {
  // Initialisation avec avgTemp pour éviter le flash d'hydratation
  const [currentTemp, setCurrentTemp] = useState(planet.avgTemp);

  useEffect(() => {
    function compute() {
      const localH = getLocalHour(
        planet.dayLengthInEarthDays,
        planet.yearLengthInEarthDays,
        planet.referenceLocalHour,
      );
      const season = getSeasonInfo(
        planet.referenceLs,
        planet.yearLengthInEarthDays,
        planet.axialTilt,
      );

      // Pour la Lune : tempDay/tempNight dépendent de la phase courante
      let tDay = planet.tempDay;
      let tNight = planet.tempNight;
      if (planet.slug === "lune") {
        const moon = getMoonPhaseInfo();
        tDay = moon.tempLit;
        tNight = moon.tempDark;
      }

      setCurrentTemp(
        getCurrentTemp(
          tDay,
          tNight,
          planet.seasonalAmplitude,
          planet.axialTilt,
          Math.floor(localH),
          Math.floor((localH % 1) * 60),
          season.ls,
          AIRLESS_SLUGS.has(planet.slug),
        ),
      );
    }

    compute();
    const interval = setInterval(compute, 10_000);
    return () => clearInterval(interval);
  }, [planet]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      key={planet.slug}
      className="relative z-10 flex flex-col items-center pb-4 pt-6 text-center text-white"
    >
      {/* Badge source */}
      {planet.dataSource === "realtime" || planet.isRealtime ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1 text-[11px] font-medium text-green-400 backdrop-blur-sm"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
          </span>
          NASA en direct
        </motion.span>
      ) : planet.dataSource === "verified" ? (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 text-[11px] font-medium text-blue-400 backdrop-blur-sm">
          ✓ Données vérifiées
        </span>
      ) : (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/50 backdrop-blur-sm">
          Estimations scientifiques
        </span>
      )}

      {/* Nom de la planète */}
      <h1 className="text-[34px] font-bold tracking-tight">{planet.name}</h1>

      {/* Température actuelle — calculée : diurne + saisonnier */}
      <motion.p
        key={currentTemp}
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mt-1 text-[96px] font-thin leading-none tracking-tighter"
      >
        {currentTemp}°
      </motion.p>

      {/* Condition */}
      <p className="mt-1 text-xl font-medium text-white/80">
        {planet.conditionIcon} {planet.condition}
      </p>

      {/* Plage diurne du jour : min nocturne / max solaire */}
      <p className="mt-1 text-lg font-medium text-white/50">
        Jour : {planet.tempDay}°&nbsp;&nbsp;Nuit : {planet.tempNight}°
      </p>

      {/* Horloge planétaire dynamique */}
      <PlanetaryClock planet={planet} />

      {/* Info orbitale */}
      {planet.yearProgress && (
        <p className="mt-1 text-[12px] font-medium text-white/25">
          🪐 {planet.yearProgress}
        </p>
      )}
    </motion.div>
  );
}
