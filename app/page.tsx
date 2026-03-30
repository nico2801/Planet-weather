"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { planets } from "@/lib/planets";
import type { PlanetData } from "@/types/planet";
import PlanetCard from "@/components/PlanetCard";
import PlanetOrb from "@/components/PlanetOrb";
import ForecastSection from "@/components/ForecastSection";
import WeatherGrid from "@/components/WeatherGrid";

export default function Home() {
  const [selectedSlug, setSelectedSlug] = useState("mars");
  const planet = planets.find((p) => p.slug === selectedSlug) ?? planets[0];

  return (
    <div
      className="relative min-h-screen overflow-x-hidden transition-colors duration-1000"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% -10%, ${planet.color}30 0%, transparent 70%),
          linear-gradient(180deg, #050508 0%, #09090b 100%)
        `,
      }}
    >
      {/* Planète en arrière-plan */}
      <AnimatePresence mode="wait">
        <PlanetOrb
          key={planet.slug}
          color={planet.color}
          colorSecondary={planet.colorSecondary}
          colorTertiary={planet.colorTertiary}
          slug={planet.slug}
        />
      </AnimatePresence>

      {/* Contenu */}
      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-col px-4 pb-16">

        {/* Sélecteur — sticky, séparé du overflow-x (bug iOS/Chrome) */}
        <div className="sticky top-0 z-20 -mx-4">
          <nav className="flex gap-2 overflow-x-auto px-4 pb-3 pt-5 scrollbar-planet"
            style={{
              background: "linear-gradient(180deg, rgba(5,5,8,0.92) 0%, rgba(5,5,8,0.7) 70%, transparent 100%)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {planets.map((p: PlanetData) => (
              <motion.button
                key={p.slug}
                onClick={() => setSelectedSlug(p.slug)}
                whileTap={{ scale: 0.94 }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all duration-300 ${
                  p.slug === selectedSlug
                    ? "text-white"
                    : "bg-white/5 text-white/35 hover:bg-white/10 hover:text-white/65"
                }`}
                style={
                  p.slug === selectedSlug
                    ? {
                        backgroundColor: `${p.color}CC`,
                        boxShadow: `0 0 18px ${p.color}55, 0 2px 8px rgba(0,0,0,0.4)`,
                      }
                    : undefined
                }
              >
                {p.emoji} {p.name}
              </motion.button>
            ))}
          </nav>
        </div>

        {/* En-tête météo */}
        <AnimatePresence mode="wait">
          <PlanetCard planet={planet} />
        </AnimatePresence>

        {/* Prévisions */}
        <motion.div
          key={`daily-${planet.slug}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          <ForecastSection
            forecast={planet.forecast}
            color={planet.color}
            colorSecondary={planet.colorSecondary}
            slug={planet.slug}
          />
        </motion.div>

        {/* Grille de détails */}
        <motion.div
          key={`grid-${planet.slug}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-3"
        >
          <WeatherGrid planet={planet} />
        </motion.div>

        {/* Fun fact */}
        <motion.div
          key={`fact-${planet.slug}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-3 overflow-hidden rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2"/>
              <line x1="7" y1="5" x2="7" y2="9.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.4" strokeLinecap="round"/>
              <circle cx="7" cy="3.5" r="0.75" fill="rgba(255,255,255,0.5)"/>
            </svg>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/35">
              Le saviez-vous ?
            </p>
          </div>
          <p className="px-4 py-3 text-[13px] leading-relaxed text-white/60">{planet.funFact}</p>
        </motion.div>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-center gap-1 text-center">
          <p className="text-[10px] font-medium uppercase tracking-widest text-white/15">
            Planet Weather — Système Solaire
          </p>
          <p className="text-[10px] text-white/12">
            Données NASA InSight (Mars) · Estimations scientifiques
          </p>
        </footer>
      </div>
    </div>
  );
}
