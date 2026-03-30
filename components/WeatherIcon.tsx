import type { ReactElement } from "react";

/**
 * Icônes météo SVG propres — remplacent les emojis dans la prévision.
 * Chaque icône est 28×28px par défaut (modifiable via size).
 */

interface WeatherIconProps {
  /** Emoji ou code (ex: "🌤️", "☀️", "🌧️") */
  icon: string;
  size?: number;
  className?: string;
}

/* Couleurs partagées */
const SUN = "#FFD60A";
const CLOUD = "rgba(255,255,255,0.75)";
const RAIN = "#60A5FA";
const SNOW = "#BAE6FD";
const STORM = "#818CF8";
const WIND = "rgba(255,255,255,0.5)";
const FIRE = "#FF453A";

function IconSun({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.27;
  const rays = 8;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      {[...Array(rays)].map((_, i) => {
        const a = (i * Math.PI * 2) / rays;
        const x1 = c + (r + s * 0.06) * Math.cos(a);
        const y1 = c + (r + s * 0.06) * Math.sin(a);
        const x2 = c + (r + s * 0.17) * Math.cos(a);
        const y2 = c + (r + s * 0.17) * Math.sin(a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={SUN} strokeWidth="1.8" strokeLinecap="round" />;
      })}
      <circle cx={c} cy={c} r={r} fill={SUN} />
    </svg>
  );
}

function IconPartlyCloudy({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      {/* Soleil derrière */}
      <circle cx={s * 0.38} cy={s * 0.4} r={s * 0.22} fill={SUN} opacity="0.9" />
      {/* Rayons */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const r0 = s * 0.26; const r1 = s * 0.34;
        return (
          <line key={i}
            x1={s * 0.38 + r0 * Math.cos(a)} y1={s * 0.4 + r0 * Math.sin(a)}
            x2={s * 0.38 + r1 * Math.cos(a)} y2={s * 0.4 + r1 * Math.sin(a)}
            stroke={SUN} strokeWidth="1.5" strokeLinecap="round" opacity="0.8"
          />
        );
      })}
      {/* Nuage devant */}
      <ellipse cx={s * 0.62} cy={s * 0.6} rx={s * 0.25} ry={s * 0.16} fill={CLOUD} />
      <circle cx={s * 0.5} cy={s * 0.6} r={s * 0.16} fill={CLOUD} />
      <circle cx={s * 0.66} cy={s * 0.54} r={s * 0.13} fill={CLOUD} />
    </svg>
  );
}

function IconCloudy({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <ellipse cx={s * 0.56} cy={s * 0.6} rx={s * 0.3} ry={s * 0.18} fill={CLOUD} opacity="0.6" />
      <ellipse cx={s * 0.5} cy={s * 0.58} rx={s * 0.28} ry={s * 0.18} fill={CLOUD} />
      <circle cx={s * 0.38} cy={s * 0.56} r={s * 0.18} fill={CLOUD} />
      <circle cx={s * 0.55} cy={s * 0.48} r={s * 0.16} fill={CLOUD} />
    </svg>
  );
}

function IconRain({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      {/* Nuage */}
      <ellipse cx={s * 0.55} cy={s * 0.42} rx={s * 0.28} ry={s * 0.17} fill={CLOUD} opacity="0.85" />
      <circle cx={s * 0.38} cy={s * 0.42} r={s * 0.17} fill={CLOUD} opacity="0.85" />
      <circle cx={s * 0.54} cy={s * 0.33} r={s * 0.15} fill={CLOUD} opacity="0.85" />
      {/* Gouttes */}
      {[[0.3, 0.62], [0.46, 0.68], [0.62, 0.62], [0.38, 0.76], [0.54, 0.78]].map(([x, y], i) => (
        <line key={i} x1={s * x} y1={s * y} x2={s * x - 2} y2={s * (y + 0.12)}
          stroke={RAIN} strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function IconSnow({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <ellipse cx={s * 0.55} cy={s * 0.4} rx={s * 0.28} ry={s * 0.17} fill={CLOUD} opacity="0.8" />
      <circle cx={s * 0.38} cy={s * 0.4} r={s * 0.17} fill={CLOUD} opacity="0.8" />
      <circle cx={s * 0.54} cy={s * 0.31} r={s * 0.15} fill={CLOUD} opacity="0.8" />
      {/* Flocons */}
      {[[0.3, 0.65], [0.47, 0.72], [0.64, 0.65]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={s * cx} cy={s * cy} r={s * 0.04} fill={SNOW} />
          {[0, 60, 120].map((d, j) => {
            const a = (d * Math.PI) / 180;
            return (
              <line key={j}
                x1={s * cx} y1={s * cy}
                x2={s * cx + s * 0.08 * Math.cos(a)} y2={s * cy + s * 0.08 * Math.sin(a)}
                stroke={SNOW} strokeWidth="1.2" strokeLinecap="round" />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function IconThunder({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <ellipse cx={s * 0.55} cy={s * 0.38} rx={s * 0.28} ry={s * 0.16} fill={CLOUD} opacity="0.85" />
      <circle cx={s * 0.38} cy={s * 0.38} r={s * 0.17} fill={CLOUD} opacity="0.85" />
      <circle cx={s * 0.54} cy={s * 0.3} r={s * 0.14} fill={CLOUD} opacity="0.85" />
      {/* Éclair */}
      <polyline
        points={`${s * 0.52},${s * 0.54} ${s * 0.42},${s * 0.67} ${s * 0.5},${s * 0.67} ${s * 0.4},${s * 0.82}`}
        fill="none" stroke="#FBBF24" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"
      />
    </svg>
  );
}

function IconWind({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      {[[0.2, 0.38, 0.72, 0.38, 0.1], [0.2, 0.5, 0.78, 0.5, 0.14], [0.2, 0.62, 0.62, 0.62, 0.1]].map(([x1, y1, x2, y2, curve], i) => (
        <path key={i}
          d={`M ${s * x1} ${s * y1} Q ${s * ((x1 as number + x2 as number) / 2)} ${s * (y1 as number - curve as number)} ${s * x2} ${s * y2}`}
          stroke={WIND} strokeWidth="1.8" strokeLinecap="round" fill="none"
        />
      ))}
    </svg>
  );
}

function IconFog({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      {[0.3, 0.44, 0.57, 0.7].map((y, i) => (
        <line key={i}
          x1={s * 0.15} y1={s * y} x2={s * (0.75 - (i % 2) * 0.1)} y2={s * y}
          stroke={WIND} strokeWidth="2" strokeLinecap="round"
          opacity={0.5 + i * 0.1}
        />
      ))}
    </svg>
  );
}

function IconFire({ s }: { s: number }) {
  const c = s / 2;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <path
        d={`M ${c} ${s * 0.85} C ${s * 0.2} ${s * 0.85} ${s * 0.1} ${s * 0.6} ${s * 0.25} ${s * 0.45}
            C ${s * 0.28} ${s * 0.6} ${s * 0.38} ${s * 0.55} ${s * 0.38} ${s * 0.55}
            C ${s * 0.3} ${s * 0.35} ${s * 0.45} ${s * 0.15} ${c} ${s * 0.12}
            C ${s * 0.5} ${s * 0.3} ${s * 0.58} ${s * 0.3} ${s * 0.55} ${s * 0.48}
            C ${s * 0.65} ${s * 0.38} ${s * 0.7} ${s * 0.5} ${s * 0.7} ${s * 0.6}
            C ${s * 0.8} ${s * 0.55} ${s * 0.82} ${s * 0.4} ${s * 0.75} ${s * 0.3}
            C ${s * 0.9} ${s * 0.45} ${s * 0.95} ${s * 0.65} ${s * 0.8} ${s * 0.85} Z`}
        fill={FIRE} opacity="0.9"
      />
      <path
        d={`M ${c} ${s * 0.78} C ${s * 0.32} ${s * 0.78} ${s * 0.28} ${s * 0.65} ${s * 0.38} ${s * 0.56}
            C ${s * 0.42} ${s * 0.65} ${s * 0.44} ${s * 0.58} ${s * 0.44} ${s * 0.58}
            C ${s * 0.42} ${s * 0.45} ${c} ${s * 0.35} ${c} ${s * 0.35}
            C ${c} ${s * 0.5} ${s * 0.58} ${s * 0.55} ${s * 0.56} ${s * 0.65}
            C ${s * 0.65} ${s * 0.6} ${s * 0.68} ${s * 0.72} ${c} ${s * 0.78} Z`}
        fill="#FBBF24" opacity="0.85"
      />
    </svg>
  );
}

function IconExplosion({ s }: { s: number }) {
  const c = s / 2;
  const spikes = 8;
  const r1 = s * 0.32; const r2 = s * 0.18;
  const points = [...Array(spikes * 2)].map((_, i) => {
    const a = (i * Math.PI) / spikes;
    const r = i % 2 === 0 ? r1 : r2;
    return `${c + r * Math.cos(a - Math.PI / 2)},${c + r * Math.sin(a - Math.PI / 2)}`;
  }).join(" ");
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <polygon points={points} fill="#FBBF24" opacity="0.9" />
      <circle cx={c} cy={c} r={s * 0.15} fill="white" opacity="0.6" />
    </svg>
  );
}

function IconIce({ s }: { s: number }) {
  const c = s / 2;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      {/* Cristal de glace principal */}
      {[0, 60, 120].map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        return (
          <g key={i}>
            <line x1={c} y1={c} x2={c + s * 0.38 * Math.cos(a)} y2={c + s * 0.38 * Math.sin(a)}
              stroke={SNOW} strokeWidth="2" strokeLinecap="round" />
            <line x1={c} y1={c} x2={c - s * 0.38 * Math.cos(a)} y2={c - s * 0.38 * Math.sin(a)}
              stroke={SNOW} strokeWidth="2" strokeLinecap="round" />
            {/* Branches secondaires */}
            {[-1, 1].map((sign) => {
              const a2 = a + sign * Math.PI / 3;
              const mx = c + s * 0.2 * Math.cos(a);
              const my = c + s * 0.2 * Math.sin(a);
              return (
                <line key={sign}
                  x1={mx} y1={my}
                  x2={mx + s * 0.1 * Math.cos(a2)} y2={my + s * 0.1 * Math.sin(a2)}
                  stroke={SNOW} strokeWidth="1.5" strokeLinecap="round" />
              );
            })}
          </g>
        );
      })}
      <circle cx={c} cy={c} r={s * 0.06} fill={SNOW} />
    </svg>
  );
}

function IconWhirl({ s }: { s: number }) {
  const c = s / 2;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <path d={`M ${c} ${c}
        m 0 -${s * 0.32}
        a ${s * 0.32} ${s * 0.32} 0 1 1 -0.01 0`}
        stroke="rgba(255,255,255,0.7)" strokeWidth="2.2" strokeLinecap="round" fill="none"
      />
      <path d={`M ${c} ${c}
        m 0 -${s * 0.2}
        a ${s * 0.2} ${s * 0.2} 0 1 0 0.01 0`}
        stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" fill="none"
      />
      <path d={`M ${c} ${c}
        m 0 -${s * 0.1}
        a ${s * 0.1} ${s * 0.1} 0 1 1 -0.01 0`}
        stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none"
      />
      {/* Flèche indiquant rotation */}
      <path d={`M ${c + s * 0.3} ${c} L ${c + s * 0.22} ${c - s * 0.12} M ${c + s * 0.3} ${c} L ${c + s * 0.22} ${c + s * 0.1}`}
        stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" fill="none"
      />
    </svg>
  );
}

function IconNight({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <path
        d={`M ${s * 0.6} ${s * 0.2} A ${s * 0.28} ${s * 0.28} 0 1 0 ${s * 0.6} ${s * 0.78}
            A ${s * 0.2} ${s * 0.2} 0 1 1 ${s * 0.6} ${s * 0.2} Z`}
        fill="rgba(255,255,255,0.75)"
      />
      {/* Étoiles */}
      {[[0.2, 0.25, 2.5], [0.3, 0.15, 2], [0.18, 0.55, 1.8], [0.25, 0.72, 2]].map(([x, y, r], i) => (
        <circle key={i} cx={s * x} cy={s * y} r={r} fill="rgba(255,255,255,0.6)" />
      ))}
    </svg>
  );
}

/* ─── Icônes de phases lunaires ─────────────────────────────────────── */

const MOON_LIT = "#E8E0D0";
const MOON_DARK = "#2A2520";
const MOON_BORDER = "rgba(255,255,255,0.15)";

/** Nouvelle Lune — disque sombre */
function IconMoonNew({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_DARK} stroke={MOON_BORDER} strokeWidth="1" />
    </svg>
  );
}

/** Croissant croissant — mince croissant à droite */
function IconMoonWaxCrescent({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_DARK} />
      <path d={`M ${c} ${c - r} A ${r} ${r} 0 0 1 ${c} ${c + r} A ${r * 0.65} ${r} 0 0 0 ${c} ${c - r}`} fill={MOON_LIT} />
    </svg>
  );
}

/** Premier Quartier — moitié droite éclairée */
function IconMoonFirstQ({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_DARK} />
      <path d={`M ${c} ${c - r} A ${r} ${r} 0 0 1 ${c} ${c + r} L ${c} ${c - r}`} fill={MOON_LIT} />
    </svg>
  );
}

/** Gibbeuse croissante — grande partie éclairée, ombre à gauche */
function IconMoonWaxGibbous({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_LIT} />
      <path d={`M ${c} ${c - r} A ${r} ${r} 0 0 0 ${c} ${c + r} A ${r * 0.55} ${r} 0 0 1 ${c} ${c - r}`} fill={MOON_DARK} />
    </svg>
  );
}

/** Pleine Lune — disque éclairé */
function IconMoonFull({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_LIT} />
      {/* Maria subtiles */}
      <circle cx={c - r * 0.2} cy={c - r * 0.15} r={r * 0.2} fill="#C8BCA0" opacity="0.5" />
      <circle cx={c + r * 0.15} cy={c + r * 0.1} r={r * 0.14} fill="#C8BCA0" opacity="0.4" />
    </svg>
  );
}

/** Gibbeuse décroissante — grande partie éclairée, ombre à droite */
function IconMoonWanGibbous({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_LIT} />
      <path d={`M ${c} ${c - r} A ${r} ${r} 0 0 1 ${c} ${c + r} A ${r * 0.55} ${r} 0 0 0 ${c} ${c - r}`} fill={MOON_DARK} />
    </svg>
  );
}

/** Dernier Quartier — moitié gauche éclairée */
function IconMoonLastQ({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_DARK} />
      <path d={`M ${c} ${c - r} A ${r} ${r} 0 0 0 ${c} ${c + r} L ${c} ${c - r}`} fill={MOON_LIT} />
    </svg>
  );
}

/** Croissant décroissant — mince croissant à gauche */
function IconMoonWanCrescent({ s }: { s: number }) {
  const c = s / 2;
  const r = s * 0.38;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <circle cx={c} cy={c} r={r} fill={MOON_DARK} />
      <path d={`M ${c} ${c - r} A ${r} ${r} 0 0 0 ${c} ${c + r} A ${r * 0.65} ${r} 0 0 1 ${c} ${c - r}`} fill={MOON_LIT} />
    </svg>
  );
}

function IconStorm({ s }: { s: number }) {
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none">
      <ellipse cx={s * 0.5} cy={s * 0.35} rx={s * 0.32} ry={s * 0.18} fill={CLOUD} opacity="0.82" />
      <circle cx={s * 0.34} cy={s * 0.38} r={s * 0.18} fill={CLOUD} opacity="0.82" />
      <circle cx={s * 0.52} cy={s * 0.27} r={s * 0.15} fill={CLOUD} opacity="0.82" />
      {/* Éclair */}
      <polyline
        points={`${s * 0.52},${s * 0.52} ${s * 0.42},${s * 0.65} ${s * 0.5},${s * 0.65} ${s * 0.38},${s * 0.82}`}
        fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
      />
      {/* Gouttes */}
      {[[0.28, 0.6], [0.68, 0.6]].map(([x, y], i) => (
        <line key={i} x1={s * x} y1={s * y} x2={s * x - 2} y2={s * (y + 0.12)}
          stroke={RAIN} strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/* ─── Map emoji → composant ──────────────────────────────────────────── */

const ICON_MAP: Record<string, (s: number) => ReactElement> = {
  "☀️": (s) => <IconSun s={s} />,
  "🌤️": (s) => <IconPartlyCloudy s={s} />,
  "⛅": (s) => <IconPartlyCloudy s={s} />,
  "🌥️": (s) => <IconCloudy s={s} />,
  "☁️": (s) => <IconCloudy s={s} />,
  "🌧️": (s) => <IconRain s={s} />,
  "🌦️": (s) => <IconRain s={s} />,
  "🌨️": (s) => <IconSnow s={s} />,
  "❄️": (s) => <IconIce s={s} />,
  "🧊": (s) => <IconIce s={s} />,
  "⛈️": (s) => <IconThunder s={s} />,
  "🌩️": (s) => <IconThunder s={s} />,
  "⛈": (s) => <IconThunder s={s} />,
  "💨": (s) => <IconWind s={s} />,
  "🌫️": (s) => <IconFog s={s} />,
  "🔥": (s) => <IconFire s={s} />,
  "💥": (s) => <IconExplosion s={s} />,
  "🌀": (s) => <IconWhirl s={s} />,
  "🌪️": (s) => <IconWhirl s={s} />,
  "🌑": (s) => <IconMoonNew s={s} />,
  "🌒": (s) => <IconMoonWaxCrescent s={s} />,
  "🌓": (s) => <IconMoonFirstQ s={s} />,
  "🌔": (s) => <IconMoonWaxGibbous s={s} />,
  "🌕": (s) => <IconMoonFull s={s} />,
  "🌖": (s) => <IconMoonWanGibbous s={s} />,
  "🌗": (s) => <IconMoonLastQ s={s} />,
  "🌘": (s) => <IconMoonWanCrescent s={s} />,
  "🔷": (s) => <IconWhirl s={s} />,
};

export default function WeatherIcon({ icon, size = 26, className = "" }: WeatherIconProps) {
  // Normalise l'emoji (retire les variation selectors)
  const key = icon.replace(/\uFE0F/g, "").trim();
  // Cherche par correspondance exacte puis par premier caractère
  const renderer = ICON_MAP[key] ?? ICON_MAP[icon.charAt(0)];

  if (!renderer) {
    // Fallback : emoji brut avec taille fixe
    return (
      <span
        className={className}
        style={{ fontSize: size * 0.85, lineHeight: 1, display: "inline-block" }}
      >
        {icon}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}>
      {renderer(size)}
    </span>
  );
}
