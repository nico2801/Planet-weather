export interface PlanetaryTime {
  year: number;
  day: number;
  daysInYear: number;
  hours: number;
  minutes: number;
}

/**
 * Calcule le temps planétaire actuel.
 *
 * Hypothèse : le 1er janvier de l'an 0, 00:00 UTC, est l'instant commun
 * où toutes les horloges planétaires affichent An 0, Jour 1, 00h00.
 *
 * L'heure est rapportée sur 24 h : chaque planète possède une horloge
 * de 24 « heures locales » dont la vitesse d'écoulement dépend de la
 * durée de son jour.
 */
export function getPlanetaryTime(
  dayLengthInEarthDays: number,
  yearLengthInEarthDays: number,
): PlanetaryTime {
  const now = new Date();
  const msPerDay = 86_400_000;

  // Jours terrestres entre le 1er janv. an 0 et le 1er janv. 2000
  // (calendrier grégorien proleptique, vérifié par JDN)
  const EPOCH_TO_2000 = 730_485;

  const jan1_2000 = Date.UTC(2000, 0, 1, 0, 0, 0);
  const daysSince2000 = (now.getTime() - jan1_2000) / msPerDay;
  const totalEarthDays = EPOCH_TO_2000 + daysSince2000;

  // Jours planétaires dans une année planétaire
  const rawDaysInYear = yearLengthInEarthDays / dayLengthInEarthDays;

  // Année planétaire courante (0-indexed)
  const totalPlanetYears = totalEarthDays / yearLengthInEarthDays;
  const year = Math.floor(totalPlanetYears);

  // Jour dans l'année courante (1-indexed)
  const earthDaysInCurrentYear =
    totalEarthDays - year * yearLengthInEarthDays;
  const planetDayInYear = earthDaysInCurrentYear / dayLengthInEarthDays;
  const day = Math.floor(planetDayInYear) + 1;

  // Heure locale (mappée sur 24 h)
  const totalPlanetDays = totalEarthDays / dayLengthInEarthDays;
  const dayFraction = ((totalPlanetDays % 1) + 1) % 1; // toujours positif
  const totalMinutes = dayFraction * 24 * 60;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.floor(totalMinutes % 60);

  return {
    year,
    day,
    daysInYear: Math.max(Math.round(rawDaysInYear), 1),
    hours,
    minutes,
  };
}

/* ═══════════════════ Saison planétaire ═══════════════════ */

export interface SeasonInfo {
  name: string;
  emoji: string;
  ls: number;
}

/**
 * Calcule la saison actuelle d'une planète.
 *
 * @param referenceLs  — Ls de référence au 29 mars 2026
 * @param yearLengthInEarthDays — durée d'une orbite
 * @param axialTilt — inclinaison axiale (degrés)
 */
export function getSeasonInfo(
  referenceLs: number,
  yearLengthInEarthDays: number,
  axialTilt: number,
): SeasonInfo {
  const msPerDay = 86_400_000;
  const ref = Date.UTC(2026, 2, 29); // 29 mars 2026
  const daysSinceRef = (Date.now() - ref) / msPerDay;
  const lsDrift = (daysSinceRef / yearLengthInEarthDays) * 360;
  const ls = (((referenceLs + lsDrift) % 360) + 360) % 360;

  const effectiveTilt = axialTilt > 90 ? 180 - axialTilt : axialTilt;

  if (effectiveTilt < 5) {
    return { name: "Aucune saison", emoji: "➖", ls };
  }

  // Pour les rotateurs rétrogrades (tilt > 90°), N↔S est inversé
  const isRetrograde = axialTilt > 90;
  const nh = isRetrograde ? "austral" : "boréal";

  if (ls < 90) return { name: `Printemps ${nh}`, emoji: "🌱", ls };
  if (ls < 180) return { name: `Été ${nh}`, emoji: "☀️", ls };
  if (ls < 270) return { name: `Automne ${nh}`, emoji: "🍂", ls };
  return { name: `Hiver ${nh}`, emoji: "❄️", ls };
}

/* ═══════════════════ Heure locale calibrée ═══════════════════ */

/**
 * Retourne l'heure locale fractionnée (0–24) pour une planète.
 *
 * Si `referenceLocalHour` est fourni, on utilise la date de référence
 * (29 mars 2026 00:00 UTC) comme point d'ancrage, puis on avance
 * l'horloge au rythme de la rotation.  C'est plus précis que l'époque
 * arbitraire an 0 pour les rotateurs lents (Mercure, Lune, Pluton).
 *
 * Sans calibration, on retombe sur l'heure de `getPlanetaryTime`.
 */
export function getLocalHour(
  dayLengthInEarthDays: number,
  yearLengthInEarthDays: number,
  referenceLocalHour?: number,
): number {
  if (referenceLocalHour != null) {
    const msPerDay = 86_400_000;
    const ref = Date.UTC(2026, 2, 29); // 29 mars 2026 00:00 UTC
    const earthDaysSinceRef = (Date.now() - ref) / msPerDay;
    const hourAdvance = earthDaysSinceRef * (24 / dayLengthInEarthDays);
    return (((referenceLocalHour + hourAdvance) % 24) + 24) % 24;
  }
  const t = getPlanetaryTime(dayLengthInEarthDays, yearLengthInEarthDays);
  return t.hours + t.minutes / 60;
}

/* ═══════════════════ Température actuelle ═══════════════════ */

/**
 * Calcule la température instantanée à l'équateur d'une planète.
 *
 * Modèle :
 *   T(h, Ls) = Tmean + A_diurne × cos(2π(h − h_pic) / 24) + A_saison × sin(Ls)
 *
 * - Tmean    = (tempDay + tempNight) / 2
 * - A_diurne = (tempDay − tempNight) / 2
 * - h_pic    = 14h pour les corps avec atmosphère, 12h pour les corps sans
 *              (l'atmosphère décale le maximum thermique de ~2h après midi)
 * - A_saison × sin(Ls) : +A_saison au solstice d'été boréal (Ls=90°),
 *                        −A_saison au solstice d'hiver boréal (Ls=270°)
 *
 * @param tempDay          – température au pic solaire (°C, équateur)
 * @param tempNight        – température avant l'aube (°C, équateur)
 * @param seasonalAmplitude – amplitude ±°C saisonnière
 * @param axialTilt        – inclinaison axiale (°)
 * @param hours            – heure locale planétaire (0–23)
 * @param minutes          – minutes locales (0–59)
 * @param ls               – longitude solaire courante (°, calculée par getSeasonInfo)
 * @param airless          – true si corps sans atmosphère (Mercure, Lune, Pluton)
 */
export function getCurrentTemp(
  tempDay: number,
  tempNight: number,
  seasonalAmplitude: number,
  axialTilt: number,
  hours: number,
  minutes: number,
  ls: number,
  airless = false,
): number {
  const tmean = (tempDay + tempNight) / 2;
  const amplitude = (tempDay - tempNight) / 2;
  const h = hours + minutes / 60;
  // Pic thermique : midi pile sans atmosphère, ~14h avec atmosphère
  const peakHour = airless ? 12 : 14;
  const diurnal = amplitude * Math.cos((2 * Math.PI * (h - peakHour)) / 24);

  const effectiveTilt = axialTilt > 90 ? 180 - axialTilt : axialTilt;
  const seasonal =
    effectiveTilt >= 5
      ? seasonalAmplitude * Math.sin((ls * Math.PI) / 180)
      : 0;

  return Math.round(tmean + diurnal + seasonal);
}

/* ═══════════════════ Phase lunaire ═══════════════════ */

export interface MoonPhaseInfo {
  /** Âge de la Lune en jours depuis la dernière nouvelle Lune */
  ageDays: number;
  /** Fraction éclairée (0–1) */
  illumination: number;
  /** Emoji de phase */
  emoji: string;
  /** Nom de la phase */
  name: string;
  /** Température représentative de la face visible côté éclairé (°C) */
  tempLit: number;
  /** Température représentative du côté sombre visible (°C) */
  tempDark: number;
}

/**
 * Calcule la phase lunaire courante.
 *
 * Référence : Nouvelle Lune du 19 mars 2026 à 02:23 UTC (astronomiquement vérifiée).
 * Période synodique : 29,53059 jours.
 *
 * Températures équatoriales (NASA LRO Diviner, Vasavada 2012) :
 *   - Subsolar point (z≈0°) : +127°C
 *   - Mi-jour (z≈45°)       : +97°C
 *   - Terminator dusk (z≈90°): −130°C (peu après coucher)
 *   - Profonde nuit          : −173°C
 *
 * Le côté "sombre" visible dépend de la phase :
 *   - Croissant/Gibbeuse croissante : bord sombre = dusk (refroidit)
 *   - Décroissante : bord sombre = dawn (se réchauffe)
 */
export function getMoonPhaseInfo(): MoonPhaseInfo {
  const SYNODIC = 29.53059;
  const msPerDay = 86_400_000;
  // Nouvelle Lune de référence : 19 mars 2026 02:23 UTC
  const newMoonRef = Date.UTC(2026, 2, 19, 2, 23, 0);
  const daysSinceNew = ((Date.now() - newMoonRef) % (SYNODIC * msPerDay) + SYNODIC * msPerDay) % (SYNODIC * msPerDay) / msPerDay;
  const age = daysSinceNew; // 0 = NL, 7.4 = PQ, 14.8 = PL, 22.1 = DQ

  // Fraction éclairée : (1 - cos(2π × age / synodique)) / 2
  const illum = (1 - Math.cos((2 * Math.PI * age) / SYNODIC)) / 2;

  // Phase
  let emoji: string;
  let name: string;
  if (age < 1.85) { emoji = "🌑"; name = "Nouvelle Lune"; }
  else if (age < 7.38) { emoji = "🌒"; name = "Croissant croissant"; }
  else if (age < 9.22) { emoji = "🌓"; name = "Premier Quartier"; }
  else if (age < 14.77) { emoji = "🌔"; name = "Gibbeuse croissante"; }
  else if (age < 16.61) { emoji = "🌕"; name = "Pleine Lune"; }
  else if (age < 22.15) { emoji = "🌖"; name = "Gibbeuse décroissante"; }
  else if (age < 23.99) { emoji = "🌗"; name = "Dernier Quartier"; }
  else if (age < 29.53) { emoji = "🌘"; name = "Croissant décroissant"; }
  else { emoji = "🌑"; name = "Nouvelle Lune"; }

  // Températures selon la phase (LRO Diviner)
  // Face éclairée : interpolation entre subsolar (+127) et terminator (~−10 près du bord)
  const tempLit = Math.round(127 - (1 - illum) * 80); // représentatif face éclairée
  // Face sombre visible
  let tempDark: number;
  if (age < 14.8) {
    // Phase croissante : bord sombre = dusk → refroidit progressivement
    // Dusk terminator juste après coucher ≈ −130°C, profonde nuit ≈ −173°C
    tempDark = Math.round(-130 - (age / 14.8) * 43);
  } else {
    // Phase décroissante : bord sombre = dawn → se réchauffe
    const daysIntoWaning = age - 14.8;
    tempDark = Math.round(-173 + (daysIntoWaning / 14.73) * 43);
  }

  return { ageDays: Math.round(age * 10) / 10, illumination: illum, emoji, name, tempLit, tempDark };
}

/**
 * Retourne l'emoji et le nom de la phase lunaire pour un jour donné (offset en jours par rapport à maintenant).
 */
export function getMoonPhaseForDay(dayOffset: number): { emoji: string; name: string; illumination: number } {
  const SYNODIC = 29.53059;
  const msPerDay = 86_400_000;
  const newMoonRef = Date.UTC(2026, 2, 19, 2, 23, 0);
  const targetMs = Date.now() + dayOffset * msPerDay;
  const daysSinceNew = ((targetMs - newMoonRef) % (SYNODIC * msPerDay) + SYNODIC * msPerDay) % (SYNODIC * msPerDay) / msPerDay;
  const age = daysSinceNew;
  const illum = (1 - Math.cos((2 * Math.PI * age) / SYNODIC)) / 2;

  let emoji: string;
  let name: string;
  if (age < 1.85) { emoji = "🌑"; name = "Nouvelle Lune"; }
  else if (age < 7.38) { emoji = "🌒"; name = "Croissant croissant"; }
  else if (age < 9.22) { emoji = "🌓"; name = "Premier Quartier"; }
  else if (age < 14.77) { emoji = "🌔"; name = "Gibbeuse croissante"; }
  else if (age < 16.61) { emoji = "🌕"; name = "Pleine Lune"; }
  else if (age < 22.15) { emoji = "🌖"; name = "Gibbeuse décroissante"; }
  else if (age < 23.99) { emoji = "🌗"; name = "Dernier Quartier"; }
  else if (age < 29.53) { emoji = "🌘"; name = "Croissant décroissant"; }
  else { emoji = "🌑"; name = "Nouvelle Lune"; }

  return { emoji, name, illumination: illum };
}

/* ═══════════════════ Labels jours terrestres ═══════════════════ */

const JOURS_FR = ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."];

/** Retourne les noms des N prochains jours terrestres en français. */
export function getEarthDayLabels(count = 7): string[] {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return JOURS_FR[d.getDay()];
  });
}

/* ═══════════════════ Prochain lever / coucher du Soleil ═══════════════════ */

export interface SunEventInfo {
  /** Compte à rebours : "4j 7h 5min" */
  countdown: string;
  /** Date GMT : "2 avr. 07:05 GMT" */
  gmtDate: string;
}

const MOIS_FR = [
  "janv.", "févr.", "mars", "avr.", "mai", "juin",
  "juil.", "août", "sept.", "oct.", "nov.", "déc.",
];

function formatDuration(earthHours: number): string {
  const totalMinutes = Math.round(earthHours * 60);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    if (hours === 0) return `${days}j 🌍`;
    return `${days}j ${hours}h 🌍`;
  }
  if (hours > 0) {
    if (minutes === 0) return `${hours}h 00min 🌍`;
    return `${hours}h ${minutes.toString().padStart(2, "0")}min 🌍`;
  }
  return `${minutes}min 🌍`;
}

function formatGMTDate(date: Date): string {
  const day = date.getUTCDate();
  const month = MOIS_FR[date.getUTCMonth()];
  const h = date.getUTCHours().toString().padStart(2, "0");
  const m = date.getUTCMinutes().toString().padStart(2, "0");
  const year = date.getUTCFullYear();
  const currentYear = new Date().getUTCFullYear();
  if (year !== currentYear) {
    return `${day} ${month} ${year} ${h}:${m} GMT`;
  }
  return `${day} ${month} ${h}:${m} GMT`;
}

/**
 * Calcule le prochain lever et coucher de soleil en temps GMT.
 *
 * Convention : lever = 6h locale, coucher = 18h locale.
 * 1 heure locale = dayLengthInEarthDays heures terrestres
 * (car 24 h locales = dayLengthInEarthDays × 24 h terrestres).
 */
export function getNextSunEvents(
  dayLengthInEarthDays: number,
  yearLengthInEarthDays: number,
  referenceLocalHour?: number,
): { sunrise: SunEventInfo; sunset: SunEventInfo } {
  const localHour = getLocalHour(
    dayLengthInEarthDays,
    yearLengthInEarthDays,
    referenceLocalHour,
  );

  const SUNRISE_HOUR = 6;
  const SUNSET_HOUR = 18;

  // Delta en heures locales jusqu'au prochain événement
  let deltaToSunrise = (SUNRISE_HOUR - localHour + 24) % 24;
  let deltaToSunset = (SUNSET_HOUR - localHour + 24) % 24;

  // Si quasi-nul, montrer le cycle suivant (24 h locales)
  if (deltaToSunrise < 0.01) deltaToSunrise = 24;
  if (deltaToSunset < 0.01) deltaToSunset = 24;

  // Conversion : 1 h locale = dayLengthInEarthDays h terrestres
  const earthHoursToSunrise = deltaToSunrise * dayLengthInEarthDays;
  const earthHoursToSunset = deltaToSunset * dayLengthInEarthDays;

  const now = Date.now();
  const sunriseDate = new Date(now + earthHoursToSunrise * 3_600_000);
  const sunsetDate = new Date(now + earthHoursToSunset * 3_600_000);

  return {
    sunrise: {
      countdown: formatDuration(earthHoursToSunrise),
      gmtDate: formatGMTDate(sunriseDate),
    },
    sunset: {
      countdown: formatDuration(earthHoursToSunset),
      gmtDate: formatGMTDate(sunsetDate),
    },
  };
}
