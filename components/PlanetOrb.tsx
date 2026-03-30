"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useCallback, useEffect } from "react";

/**
 * Planète interactive en arrière-plan.
 * Réagit à la souris (parallaxe) et tourne lentement.
 */

interface PlanetOrbProps {
  color: string;
  colorSecondary: string;
  colorTertiary: string;
  slug: string;
}

/** Rendu SVG spécifique par planète (anneaux Saturne, tache Jupiter, etc.) */
function getPlanetExtra(slug: string, color: string) {
  switch (slug) {
    case "soleil":
      return (
        <>
          {/* Couronne / rayons */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1="150"
              y1="150"
              x2={150 + 130 * Math.cos((a * Math.PI) / 180)}
              y2={150 + 130 * Math.sin((a * Math.PI) / 180)}
              stroke={color}
              strokeWidth="3"
              opacity="0.2"
            />
          ))}
          {/* Taches solaires */}
          <circle cx="135" cy="145" r="8" fill="#8B4513" opacity="0.35" />
          <circle cx="165" cy="130" r="5" fill="#8B4513" opacity="0.3" />
          <circle cx="155" cy="165" r="6" fill="#8B4513" opacity="0.25" />
        </>
      );
    case "lune":
      return (
        <>
          {/* Cratères */}
          <circle cx="130" cy="125" r="14" fill="#555" opacity="0.3" />
          <circle cx="170" cy="155" r="10" fill="#555" opacity="0.25" />
          <circle cx="145" cy="175" r="8" fill="#555" opacity="0.2" />
          <circle cx="165" cy="120" r="6" fill="#555" opacity="0.2" />
          {/* Ombre de phase (nouvelle lune — face sombre) */}
          <circle cx="170" cy="150" r="88" fill="black" opacity="0.35" />
        </>
      );
    case "saturne":
      return (
        <ellipse
          cx="150"
          cy="150"
          rx="130"
          ry="30"
          fill="none"
          stroke={color}
          strokeWidth="8"
          opacity="0.4"
          transform="rotate(-20, 150, 150)"
        />
      );
    case "jupiter":
      return (
        <>
          {/* Bandes */}
          <ellipse cx="150" cy="120" rx="80" ry="8" fill={color} opacity="0.2" />
          <ellipse cx="150" cy="145" rx="85" ry="6" fill={color} opacity="0.15" />
          <ellipse cx="150" cy="175" rx="75" ry="7" fill={color} opacity="0.2" />
          {/* Tache Rouge */}
          <ellipse cx="180" cy="160" rx="18" ry="12" fill="#FF6347" opacity="0.4" />
        </>
      );
    case "mars":
      return (
        <>
          {/* Calotte polaire */}
          <ellipse cx="150" cy="82" rx="35" ry="10" fill="white" opacity="0.25" />
        </>
      );
    case "neptune":
      return (
        <>
          {/* Tache sombre */}
          <ellipse cx="130" cy="140" rx="20" ry="14" fill="#1A237E" opacity="0.4" />
        </>
      );
    default:
      return null;
  }
}

export default function PlanetOrb({ color, colorSecondary, colorTertiary, slug }: PlanetOrbProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const rotateX = useTransform(springY, [-300, 300], [8, -8]);
  const rotateY = useTransform(springX, [-300, 300], [-8, 8]);
  const translateX = useTransform(springX, [-300, 300], [-15, 15]);
  const translateY = useTransform(springY, [-300, 300], [-15, 15]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      key={slug}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          perspective: 800,
        }}
        className="relative"
      >
        <svg
          width="400"
          height="400"
          viewBox="0 0 300 300"
          className="opacity-40"
          style={{ animation: "planet-rotate 60s linear infinite" }}
        >
          <defs>
            {/* Gradient principal sphérique */}
            <radialGradient id={`planet-grad-${slug}`} cx="40%" cy="35%" r="50%">
              <stop offset="0%" stopColor={colorTertiary} stopOpacity="1" />
              <stop offset="50%" stopColor={color} stopOpacity="0.9" />
              <stop offset="100%" stopColor={colorSecondary} stopOpacity="0.6" />
            </radialGradient>
            {/* Lumière spéculaire */}
            <radialGradient id={`planet-light-${slug}`} cx="35%" cy="30%" r="30%">
              <stop offset="0%" stopColor="white" stopOpacity="0.35" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            {/* Ombre */}
            <radialGradient id={`planet-shadow-${slug}`} cx="70%" cy="65%" r="50%">
              <stop offset="0%" stopColor="transparent" stopOpacity="0" />
              <stop offset="70%" stopColor="black" stopOpacity="0.3" />
              <stop offset="100%" stopColor="black" stopOpacity="0.5" />
            </radialGradient>
          </defs>
          {/* Corps de la planète */}
          <circle cx="150" cy="150" r="90" fill={`url(#planet-grad-${slug})`} />
          {/* Extras spécifiques */}
          {getPlanetExtra(slug, color)}
          {/* Lumière */}
          <circle cx="150" cy="150" r="90" fill={`url(#planet-light-${slug})`} />
          {/* Ombre */}
          <circle cx="150" cy="150" r="90" fill={`url(#planet-shadow-${slug})`} />
        </svg>
      </motion.div>

      {/* Halo lumineux diffus */}
      <div
        className="absolute h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  );
}
