"use client";

import { useState, useEffect } from "react";
import type { ReactElement } from "react";
import { motion } from "framer-motion";
import type { PlanetData } from "@/types/planet";
import { getNextSunEvents } from "@/lib/planetary-time";

/* Icônes SVG inline pour les cartes de détail */
function IconWind() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 5.5 Q8 2.5 11.5 5.5 Q14 7.5 11.5 9.5 Q9 11.5 8 9" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M2 8 Q7 5.5 10 8" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M2 10.5 Q6 8.5 8.5 10.5 Q10 11.8 9 13" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}
function IconThermometer() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="6.5" y="2" width="3" height="9" rx="1.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
      <circle cx="8" cy="13" r="2.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
      <line x1="8" y1="7" x2="8" y2="12" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
function IconPressure() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="5.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
      <path d="M8 8 L11 5.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="8" cy="8" r="1" fill="rgba(255,255,255,0.6)"/>
      <line x1="4" y1="12.5" x2="12" y2="12.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    </svg>
  );
}
function IconUV() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="3" fill="#FBBF24" opacity="0.9"/>
      {[0,45,90,135,180,225,270,315].map((a,i)=>{
        const r=(a*Math.PI)/180;
        return <line key={i} x1={8+4.5*Math.cos(r)} y1={8+4.5*Math.sin(r)} x2={8+6.2*Math.cos(r)} y2={8+6.2*Math.sin(r)} stroke="#FBBF24" strokeWidth="1.4" strokeLinecap="round"/>;
      })}
    </svg>
  );
}
function IconHumidity() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 2 C8 2 3.5 7.5 3.5 10.5 A4.5 4.5 0 0 0 12.5 10.5 C12.5 7.5 8 2 8 2Z" stroke="#60A5FA" strokeWidth="1.4" fill="#60A5FA" fillOpacity="0.2"/>
    </svg>
  );
}
function IconVisibility() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M1.5 8 C4 4 12 4 14.5 8 C12 12 4 12 1.5 8Z" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" fill="none"/>
      <circle cx="8" cy="8" r="2.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3"/>
      <circle cx="8" cy="8" r="1" fill="rgba(255,255,255,0.5)"/>
    </svg>
  );
}
function IconSunrise() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 12 Q8 6 13.5 12" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <line x1="8" y1="11" x2="8" y2="8" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6.5 9.5 L8 8 L9.5 9.5" stroke="#FBBF24" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="3" y1="13.5" x2="13" y2="13.5" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}
function IconSunset() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 10 Q8 4 13.5 10" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <line x1="8" y1="9" x2="8" y2="12" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6.5 10.5 L8 12 L9.5 10.5" stroke="#F97316" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="3" y1="13.5" x2="13" y2="13.5" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

/** Grille de détails météo — style Apple Weather (cartes individuelles) */

interface WeatherGridProps {
  planet: PlanetData;
}

interface DetailCardProps {
  icon: ReactElement;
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
      <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-white/40">
        {icon} {label}
      </span>
      <div className="mt-2">
        <p className="text-[15px] font-semibold leading-snug text-white">{value}</p>
        {detail && (
          <p className="mt-1 text-xs text-white/35">{detail}</p>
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
    { icon: <IconWind />,        label: "Vent",       value: planet.wind },
    { icon: <IconThermometer />, label: "Jour / Nuit", value: planet.feelsLike },
    { icon: <IconPressure />,    label: "Pression",   value: planet.pressure },
    { icon: <IconUV />,          label: "UV",         value: planet.uv },
    { icon: <IconHumidity />,    label: "Humidité",   value: planet.humidity },
    { icon: <IconVisibility />,  label: "Visibilité", value: planet.visibility },
    { icon: <IconSunrise />,     label: "Lever",      value: sunriseValue, detail: sunriseDetail },
    { icon: <IconSunset />,      label: "Coucher",    value: sunsetValue,  detail: sunsetDetail },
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
