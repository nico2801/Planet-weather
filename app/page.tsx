"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { planets } from "@/lib/planets";
import PlanetCard from "@/components/PlanetCard";
import PlanetOrb from "@/components/PlanetOrb";
import ForecastSection from "@/components/ForecastSection";
import WeatherGrid from "@/components/WeatherGrid";

export default function Home() {
  const [selectedSlug, setSelectedSlug] = useState("mars");
  const planet = planets.find((p) => p.slug === selectedSlug) ?? planets[0];

  return (
    <div
      className="relative min-h-screen overflow-x-hidden transition-colors duration-700"
      style={{
        background: `linear-gradient(180deg, ${planet.color}25 0%, ${planet.colorSecondary}15 30%, #09090b 60%)`,
      }}
    >
      {/* Planète interactive en arrière-plan */}
      <AnimatePresence mode="wait">
        <PlanetOrb
          key={planet.slug}
          color={planet.color}
          colorSecondary={planet.colorSecondary}
          colorTertiary={planet.colorTertiary}
          slug={planet.slug}
        />
      </AnimatePresence>

      {/* Contenu scrollable */}
      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-col px-4 pb-12">
        {/* Sélecteur de planètes — pilules horizontales */}
        {/* sticky séparé du overflow-x pour éviter le bug de scroll horizontal iOS/Chrome */}
        <div className="sticky top-0 z-20 -mx-4">
        <nav className="flex gap-2 overflow-x-auto bg-gradient-to-b from-black/60 via-black/40 to-transparent px-4 pb-4 pt-4 backdrop-blur-xl scrollbar-planet">
          {planets.map((p) => (
            <button
              key={p.slug}
              onClick={() => setSelectedSlug(p.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-300 ${
                p.slug === selectedSlug
                  ? "text-white"
                  : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/70"
              }`}
              style={
                p.slug === selectedSlug
                  ? {
                      backgroundColor: `${p.color}CC`,
                      boxShadow: `0 2px 20px ${p.color}50`,
                    }
                  : undefined
              }
            >
              {p.emoji} {p.name}
            </button>
          ))}
        </nav>
        </div>

        {/* En-tête météo (température géante) */}
        <AnimatePresence mode="wait">
          <PlanetCard planet={planet} />
        </AnimatePresence>

        {/* Prévisions quotidiennes */}
        <motion.div
          key={`daily-${planet.slug}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <ForecastSection
            forecast={planet.forecast}
            color={planet.color}
            colorSecondary={planet.colorSecondary}
          />
        </motion.div>

        {/* Grille de détails */}
        <div className="mt-3">
          <WeatherGrid planet={planet} />
        </div>

        {/* Fun fact */}
        <motion.div
          key={`fact-${planet.slug}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
        >
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/40">
            💡 Le saviez-vous ?
          </p>
          <p className="text-sm leading-relaxed text-white/70">{planet.funFact}</p>
        </motion.div>

        {/* Footer */}
        <footer className="mt-8 text-center text-[11px] text-white/20">
          Données NASA InSight (Mars) · Estimations scientifiques (autres planètes)
          <br />
          Planet Weather — Système Solaire
        </footer>
      </div>
    </div>
  );
}
