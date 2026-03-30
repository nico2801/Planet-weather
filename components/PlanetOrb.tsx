"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useCallback, useEffect } from "react";

/**
 * Planete en arriere-plan --- vraies images NASA.
 * Parallax souris + rotation lente + halo lumineux.
 */

interface PlanetOrbProps {
  color: string;
  colorSecondary: string;
  colorTertiary: string;
  slug: string;
}

/* --- Mapping slug -> image + taille + zoom ---- */

const PLANET_IMAGES: Record<string, { src: string; size: number; round: boolean; scale: number; aspect?: number }> = {
  soleil:  { src: "/planets/soleil.jpg",  size: 420, round: true,  scale: 1.22 },
  mercure: { src: "/planets/mercure.jpg", size: 340, round: true,  scale: 1.22 },
  venus:   { src: "/planets/venus.jpg",   size: 380, round: true,  scale: 1.2  },
  terre:   { src: "/planets/terre.jpg",   size: 400, round: true,  scale: 1.14 },
  lune:    { src: "/planets/lune.jpg",    size: 380, round: true,  scale: 1.18 },
  mars:    { src: "/planets/mars.jpg",    size: 380, round: true,  scale: 1.16 },
  jupiter: { src: "/planets/jupiter.jpg", size: 440, round: true,  scale: 1.16 },
  saturne: { src: "/planets/saturne.jpg", size: 700, round: false, scale: 1,    aspect: 2233 / 4613 },
  uranus:  { src: "/planets/uranus.png",  size: 380, round: true,  scale: 1.14 },
  neptune: { src: "/planets/neptune.jpg", size: 380, round: true,  scale: 1.2  },
  pluton:  { src: "/planets/pluton.jpg",  size: 320, round: true,  scale: 1.16 },
};

/* --- Composant principal ---- */

export default function PlanetOrb(props: PlanetOrbProps) {
  const { color, slug } = props;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 22 });

  const rotateX = useTransform(springY, [-300, 300], [6, -6]);
  const rotateY = useTransform(springX, [-300, 300], [-6, 6]);
  const translateX = useTransform(springX, [-300, 300], [-18, 18]);
  const translateY = useTransform(springY, [-300, 300], [-18, 18]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    },
    [mouseX, mouseY],
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const planet = PLANET_IMAGES[slug] ?? { src: "", size: 380, round: true, scale: 1.15 };
  const imgW = planet.size;
  const imgH = planet.aspect ? Math.round(planet.size * planet.aspect) : planet.size;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0, scale: 0.75 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.75 }}
      transition={{ duration: 1.0, ease: "easeOut" }}
      key={slug}
    >
      {/* Double halo : large + concentre */}
      <div
        className="absolute rounded-full opacity-25 blur-[120px]"
        style={{ width: 700, height: 700, backgroundColor: color }}
      />
      <div
        className="absolute rounded-full opacity-15 blur-[60px]"
        style={{ width: 400, height: 400, backgroundColor: color }}
      />

      {/* Planete avec parallax */}
      <motion.div
        style={{ rotateX, rotateY, x: translateX, y: translateY, perspective: 1000 }}
        className="relative"
        animate={slug !== "saturne" ? { rotate: 360 } : undefined}
        transition={slug !== "saturne" ? {
          rotate: { duration: 80, repeat: Infinity, ease: "linear" },
        } : undefined}
      >
        <motion.div
          className="drop-shadow-2xl"
          style={{
            width: imgW,
            height: imgH,
            overflow: "hidden",
            ...(planet.round ? {
              borderRadius: "50%",
              maskImage: "radial-gradient(circle, black 55%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle, black 55%, transparent 72%)",
            } : {
              maskImage: "radial-gradient(ellipse 50% 48% at center, black 60%, transparent 90%)",
              WebkitMaskImage: "radial-gradient(ellipse 50% 48% at center, black 60%, transparent 90%)",
            }),
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={planet.src}
            alt={slug}
            width={imgW}
            height={imgH}
            className="h-full w-full object-cover opacity-90"
            style={{ transform: `scale(${planet.scale})` }}
            draggable={false}
          />
          {/* Ombre portee interne pour donner du relief */}
          {planet.round && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle at 38% 34%, rgba(255,255,255,0.18) 0%, transparent 50%), radial-gradient(circle at 67% 63%, rgba(0,0,0,0.5) 0%, transparent 70%)",
              }}
            />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
