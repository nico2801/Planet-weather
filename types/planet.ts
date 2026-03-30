/** Types pour les données météo planétaires */

export interface ForecastDay {
  /** Nom du jour spécifique à la planète */
  day: string;
  /** Icône météo (emoji) */
  icon: string;
  condition: string;
  high: number;
  low: number;
}

export interface PlanetData {
  slug: string;
  name: string;
  emoji: string;
  color: string;
  colorSecondary: string;
  colorTertiary: string;
  /** Durée d'un jour local en jours terrestres */
  dayLengthInEarthDays: number;
  /** Durée d'une année locale en jours terrestres */
  yearLengthInEarthDays: number;
  /** Inclinaison axiale en degrés (pour calcul saisonnier) */
  axialTilt: number;
  /** Longitude solaire (Ls) de référence le 29 mars 2026 (0–360°) */
  referenceLs: number;
  /** Heure locale de référence le 29 mars 2026 (0–24, optionnel, calibration diurne) */
  referenceLocalHour?: number;
  avgTemp: number;
  minTemp: number;
  maxTemp: number;
  /** Température équatoriale au pic solaire (°C) — midi local */
  tempDay: number;
  /** Température équatoriale avant l'aube (°C) — minimum nocturne */
  tempNight: number;
  /** Amplitude ±°C de la variation saisonnière (hémisphère boréal) */
  seasonalAmplitude: number;
  condition: string;
  conditionIcon: string;
  wind: string;
  pressure: string;
  uv: string;
  humidity: string;
  visibility: string;
  feelsLike: string;
  sunrise: string;
  sunset: string;
  funFact: string;
  isRealtime: boolean;
  /** "realtime" | "verified" | "estimated" — contrôle le badge affiché */
  dataSource?: "realtime" | "verified" | "estimated";
  dayLabel: string;
  /** Durée d'un jour local (ex: "24h 37min") */
  dayDuration: string;
  /** Progression dans l'année (ex: "Sol 446 / 669 — Année martienne 38") */
  yearProgress: string;
  /** Infos saisonnières (optionnel) */
  seasons: string;
  forecast: ForecastDay[];
}

/** Réponse simplifiée de l'API NASA InSight */
export interface NasaMarsData {
  minTemp: number;
  maxTemp: number;
  pressure: number;
  windSpeed: number;
}
