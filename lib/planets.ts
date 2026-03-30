import type { PlanetData } from "@/types/planet";

/**
 * Données météo du système solaire — référence : 29 mars 2026.
 *
 * Sources : Wikipedia (recoupé NASA NSSDC, ESA, JPL).
 * Températures en °C · Pressions en kPa · Gravités en m/s².
 *
 * ── Champs diurnes/saisonniers ────────────────────────────────────────────────
 * tempDay            : température équatoriale au pic solaire (°C)
 * tempNight          : température équatoriale avant l'aube (°C)
 * seasonalAmplitude  : ±°C de variation saisonnière (axe boréal)
 *
 * Modèle de température courante (lib/planetary-time.ts → getCurrentTemp) :
 *   T(h, Ls) = (tempDay+tempNight)/2
 *            + (tempDay−tempNight)/2 × cos(2π(h−h_pic)/24)   ← cycle diurne
 *            + seasonalAmplitude × sin(Ls × π/180)            ← saison
 *   h_pic = 14h (atmosphère) / 12h (sans atmosphère : Mercure, Lune, Pluton)
 *
 * ── Prévisions (forecast high / low) ─────────────────────────────────────────
 * high ≈ tempDay + décalage saisonnier courant  (pic de chaque jour terrestre)
 * low  ≈ tempNight + décalage saisonnier courant (creux de chaque jour terrestre)
 * Variations quotidiennes = bruit météo (±2–5 °C selon la planète).
 *
 * referenceLs = longitude solaire le 29 mars 2026 (0–360°).
 */
export const planets: PlanetData[] = [
  // ═══════════════════ SOLEIL ═══════════════════
  // Pas de cycle jour/nuit réel. tempDay ≈ tempNight (photosphère isotrope).
  // seasonalAmplitude simule le cycle d'activité de ~11 ans (taches, éruptions).
  {
    slug: "soleil",
    name: "Soleil",
    emoji: "☀️",
    color: "#FFD60A",
    colorSecondary: "#FF9F0A",
    colorTertiary: "#FF6723",
    dayLengthInEarthDays: 25.38,
    yearLengthInEarthDays: 4017,
    axialTilt: 7.25,
    referenceLs: 0,
    referenceLocalHour: 12,
    avgTemp: 5499,
    minTemp: 3500,
    maxTemp: 15700000,
    tempDay: 5505,
    tempNight: 5505,   // photosphère isotrope : pas de jour/nuit
    seasonalAmplitude: 5, // bruit cycle solaire (~11 ans)
    condition: "Cycle 25 — proche du maximum",
    conditionIcon: "🔥",
    wind: "400 km/s",
    pressure: "N/A (plasma)",
    uv: "N/A (source)",
    humidity: "0 %",
    visibility: "149,6 M km",
    feelsLike: "+5 505 °C",
    sunrise: "—",
    sunset: "—",
    funFact:
      "Le Soleil perd 4,26 millions de tonnes de masse chaque seconde par fusion nucléaire (E = mc²). Le noyau atteint 15,7 millions de °C à 250 milliards d'atmosphères, mais un photon produit au centre met environ 170 000 ans à atteindre la surface.",
    isRealtime: false,
    dataSource: "verified",
    dayLabel: "jours terrestres",
    dayDuration: "25,38 jours terrestres (équateur) — 33,5j (pôles)",
    yearProgress: "Cycle de 11 ans · Rotation différentielle 25,4j–33,5j",
    seasons:
      "Pas de saisons. Cycle d'activité de ~11 ans (taches, éruptions). Le cycle 25 actuel approche de son maximum avec une augmentation des éjections de masse coronale.",
    forecast: [
      { day: "d1", icon: "☀️", condition: "Taches actives", high: 5508, low: 5500 },
      { day: "d2", icon: "☀️", condition: "Éruption classe M", high: 5512, low: 5498 },
      { day: "d3", icon: "☀️", condition: "Vent rapide", high: 5506, low: 5501 },
      { day: "d4", icon: "☀️", condition: "Calme relatif", high: 5504, low: 5503 },
      { day: "d5", icon: "☀️", condition: "Éjection coronale", high: 5510, low: 5497 },
      { day: "d6", icon: "☀️", condition: "Taches multiples", high: 5507, low: 5501 },
      { day: "d7", icon: "☀️", condition: "Déclin d'activité", high: 5504, low: 5502 },
    ],
  },

  // ═══════════════════ MERCURE ═══════════════════
  // Tilt 0,034° → aucune saison. Écart jour/nuit record : ~610 °C.
  // Corps sans atmosphère → h_pic = 12h (pic thermique à midi local).
  // Jour solaire = 176 j terrestres → en 7 j terrestres, la planète ne tourne
  // que de 4 % (~0,95 h locale). La température au point de référence évolue
  // de seulement ~1–2 °C/jour terrestre. High ≈ Low ± 1 °C.
  // Sources : NASA NSSDC Mercury Fact Sheet, science.nasa.gov/mercury/facts
  {
    slug: "mercure",
    name: "Mercure",
    emoji: "☿",
    color: "#8E8E93",
    colorSecondary: "#636366",
    colorTertiary: "#48484A",
    dayLengthInEarthDays: 175.942,
    yearLengthInEarthDays: 87.969,
    axialTilt: 0.034,
    referenceLs: 0,
    referenceLocalHour: 11,
    avgTemp: 167,
    minTemp: -180,
    maxTemp: 430,
    tempDay: 430,          // face exposée au Soleil (NASA)
    tempNight: -180,       // face nuit (NASA)
    seasonalAmplitude: 0,  // tilt 0,034° → aucun effet saisonnier axial
    condition: "Exosphère uniquement",
    conditionIcon: "🌑",
    wind: "0 km/h",
    pressure: "~0 hPa",
    uv: "Index ~45",
    humidity: "0 %",
    visibility: "Infinie",
    feelsLike: "+430 / −180 °C",
    sunrise: "Tous les 176 j",
    sunset: "88 j après lever",
    funFact:
      "Mercure est en résonance spin-orbite 3:2 : elle fait exactement 3 rotations pour 2 orbites. Résultat : un jour solaire (176 j) dure 2 années mercuriennes (88 j). Malgré sa proximité au Soleil, ses cratères polaires ombragés en permanence abritent de la glace d'eau à −170 °C.",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "175,94 jours terrestres (solaire) · 58,65j (sidéral)",
    yearProgress: "Résonance spin-orbite 3:2 · Excentricité record (e = 0,206)",
    seasons:
      "Aucune saison axiale. L'inclinaison de 0,034° est quasi nulle. L'écart thermique jour/nuit est le plus grand du système solaire (~610 °C). La résonance 3:2 signifie qu'un jour solaire dure deux années mercuriennes.",
    // Prévision : au 29 mars 2026, heure locale Mercure ≈ 11h (proche midi).
    // Le Soleil avance de 0,136 h/j terr. → en 7j = +0,95h locale.
    // T(h) = 125 + 305×cos(2π(h−12)/24).
    // En 7 j terrestres la température au point de référence monte lentement
    // de ~420 °C vers ~430 °C (approche du zénith). La « range » quotidienne
    // est quasi nulle car Mercure ne tourne que de 0,14 h locale par jour.
    forecast: [
      { day: "d1", icon: "🌑", condition: "Proche midi solaire", high: 421, low: 419 },
      { day: "d2", icon: "🌑", condition: "Montée lente", high: 423, low: 421 },
      { day: "d3", icon: "🌑", condition: "Pic imminent", high: 425, low: 423 },
      { day: "d4", icon: "🌑", condition: "Quasi-zénith", high: 427, low: 425 },
      { day: "d5", icon: "🌑", condition: "Zénith solaire", high: 429, low: 427 },
      { day: "d6", icon: "🌑", condition: "Début d'après-midi", high: 430, low: 428 },
      { day: "d7", icon: "🌑", condition: "Après-midi lent", high: 430, low: 428 },
    ],
  },

  // ═══════════════════ VÉNUS ═══════════════════
  // Tilt 177,36° (effectif 2,64°) → isotherme, aucune saison.
  // Effet de serre extrême : ΔT jour/nuit < 5 °C (NASA Venus Facts 2023).
  // Sources : NASA, Nature Scientific Reports (Drossart & Encrenaz 2012)
  {
    slug: "venus",
    name: "Vénus",
    emoji: "♀",
    color: "#FF9F0A",
    colorSecondary: "#FF6723",
    colorTertiary: "#BF5AF2",
    dayLengthInEarthDays: 116.75,
    yearLengthInEarthDays: 224.701,
    axialTilt: 177.36,
    referenceLs: 0,
    referenceLocalHour: 12,
    avgTemp: 464,
    minTemp: 377,
    maxTemp: 477,
    tempDay: 465,          // surface côté jour (quasi-identique à la nuit)
    tempNight: 463,        // surface côté nuit — ΔT < 2 °C (mesures orbitales)
    seasonalAmplitude: 0,  // effectiveTilt 2,64° → aucune saison
    condition: "Effet de serre extrême — pluie d'acide",
    conditionIcon: "🌧️",
    wind: "360 km/h (nuages)",
    pressure: "93 000 hPa",
    uv: "Index 0",
    humidity: "0,002 %",
    visibility: "~1 km",
    feelsLike: "+465 / +463 °C",
    sunrise: "À l'ouest · /116,75 j",
    sunset: "À l'est · /116,75 j",
    funFact:
      "Vénus a l'effet de serre le plus puissant du système solaire : sa surface à 464 °C est plus chaude que Mercure, malgré une distance au Soleil 2× plus grande. Les nuages d'acide sulfurique tournent autour de la planète en seulement 4 jours (super-rotation), 60× plus vite que la planète elle-même. Du volcanisme actif a été confirmé en 2023 sur le Maat Mons.",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "116,75 jours terrestres (solaire) · 243j (sidéral, rétrograde)",
    yearProgress: "Rotation rétrograde · Orbite quasi-circulaire (e < 0,01)",
    seasons:
      "Aucune saison. L'inclinaison axiale est de 177,36° (2,64° en rétrograde). La surface est isotherme : même température au pôle et à l'équateur, de jour comme de nuit.",
    // Prévision : variation quasi nulle — ΔT sur 7 j < 4 °C
    forecast: [
      { day: "d1", icon: "🌧️", condition: "Pluie d'acide H₂SO₄", high: 466, low: 462 },
      { day: "d2", icon: "🌫️", condition: "Brume épaisse", high: 465, low: 463 },
      { day: "d3", icon: "⛈️", condition: "Super-rotation", high: 466, low: 462 },
      { day: "d4", icon: "🌧️", condition: "Pluie continue", high: 465, low: 463 },
      { day: "d5", icon: "🌫️", condition: "Nuages denses", high: 465, low: 462 },
      { day: "d6", icon: "⛈️", condition: "Orage + éclairs", high: 466, low: 463 },
      { day: "d7", icon: "🌧️", condition: "Bruine H₂SO₄", high: 465, low: 462 },
    ],
  },

  // ═══════════════════ TERRE ═══════════════════
  // Tilt 23,44° → 4 saisons. Ls ≈ 9° le 29 mars 2026 (9j après équinoxe).
  // tempDay/tempNight : moyennes NH (hémisphère nord, land+ocean) fin mars.
  //   High moyen NH fin mars : ~12 °C (ERA5 1991-2020, NOAA NCEP)
  //   Low moyen NH fin mars  : ~3 °C
  // seasonalAmplitude = 12 °C (NH : ~−2 °C en janvier → ~22 °C en juillet)
  // Décalage saisonnier actuel (Ls=9°) : 12×sin(9°) ≈ +1,9 °C
  {
    slug: "terre",
    name: "Terre",
    emoji: "🌍",
    color: "#007AFF",
    colorSecondary: "#34C759",
    colorTertiary: "#5AC8FA",
    dayLengthInEarthDays: 1.0,
    yearLengthInEarthDays: 365.25,
    axialTilt: 23.44,
    referenceLs: 9,
    referenceLocalHour: 0,
    avgTemp: 15,
    minTemp: -89,
    maxTemp: 57,
    tempDay: 12,          // pic moyen NH fin mars (ERA5 land+ocean)
    tempNight: 3,         // creux moyen NH fin mars (ERA5 land+ocean)
    seasonalAmplitude: 12, // ±°C NH annuel (dominé par l'asymétrie des continents)
    condition: "Printemps boréal — climat tempéré",
    conditionIcon: "🌤️",
    wind: "15 km/h moy.",
    pressure: "1 013 hPa",
    uv: "Index 4",
    humidity: "70 %",
    visibility: "20 km",
    feelsLike: "+12 / +3 °C",
    sunrise: "06:45",
    sunset: "19:15",
    funFact:
      "La Terre est la seule planète dont le nom ne vient pas de la mythologie gréco-romaine. Sa température moyenne globale a augmenté de 1,1 °C depuis 1850 (source GIEC AR6). 71 % de la surface est couverte d'eau liquide — unique dans le système solaire. La distribution asymétrique des continents (plus au nord) rend l'hémisphère sud 1,5 °C plus froid en moyenne.",
    isRealtime: false,
    dataSource: "verified",
    dayLabel: "jours terrestres",
    dayDuration: "24h 0min 0s",
    yearProgress: "365,25 jours par an · Inclinaison 23,44°",
    seasons:
      "4 saisons marquées (inclinaison 23,44°). La distribution inégale des continents (plus au nord) rend l'été boréal plus doux (+16 °C global en juillet) et l'hiver boréal plus froid (+12,5 °C global en janvier).",
    // Prévision NH boréale fin mars — temps printanier variable
    // Climat réaliste : alternance perturbations atlantiques / anticyclones
    forecast: [
      { day: "d1", icon: "🌤️", condition: "Douceur printanière", high: 13, low: 4 },
      { day: "d2", icon: "🌧️", condition: "Front atlantique", high: 9, low: 5 },
      { day: "d3", icon: "⛅", condition: "Éclaircies", high: 12, low: 3 },
      { day: "d4", icon: "🌤️", condition: "Anticyclone NH", high: 16, low: 6 },
      { day: "d5", icon: "🌧️", condition: "Dépression active", high: 8, low: 4 },
      { day: "d6", icon: "⛈️", condition: "Averses orageuses", high: 11, low: 5 },
      { day: "d7", icon: "🌤️", condition: "Retour au calme", high: 15, low: 5 },
    ],
  },

  // ═══════════════════ LUNE ═══════════════════
  // Tilt 1,54° → aucune saison. Corps sans atmosphère → h_pic = 12h.
  // Écart thermique : +127 °C (midi) / −173 °C (nuit profonde) — NASA LRO Diviner.
  // Jour lunaire = 29,53 j terrestres : 7 j terrestres ≈ 24 % du cycle.
  //
  // Phase au 29 mars 2026 : Nouvelle Lune le 19 mars 02:23 UTC → âge = 10 j.
  //   illum = (1−cos(2π×10/29,53))/2 ≈ 76 % → Gibbeuse croissante.
  //   Pleine Lune vers le 3 avril (âge ~14,8 j).
  // Source : NASA LRO Diviner, Vasavada 2012, timeanddate.com moon phases 2026
  {
    slug: "lune",
    name: "Lune",
    emoji: "🌙",
    color: "#AEAEB2",
    colorSecondary: "#636366",
    colorTertiary: "#D1D1D6",
    dayLengthInEarthDays: 29.53,
    yearLengthInEarthDays: 365.25,
    axialTilt: 1.54,
    referenceLs: 0,
    referenceLocalHour: 16,
    avgTemp: -23,
    minTemp: -248,
    maxTemp: 127,
    // tempDay/tempNight : valeurs au 29 mars 2026 (76 % éclairée)
    // Remplacées dynamiquement par getMoonPhaseInfo() dans PlanetCard
    tempDay: 96,           // face éclairée 76 % → avg ~96 °C (LRO Diviner)
    tempNight: -159,       // bord sombre dusk, âge 10 j (LRO Diviner)
    seasonalAmplitude: 0,  // tilt 1,54° → aucune saison significative
    condition: "Gibbeuse croissante — 76 % éclairée",
    conditionIcon: "🌔",
    wind: "0 km/h",
    pressure: "~0 hPa",
    uv: "Index ~20",
    humidity: "0 %",
    visibility: "Infinie",
    feelsLike: "+127 / −173 °C",
    sunrise: "Tous les 29,5 j",
    sunset: "14,8 j après lever",
    funFact:
      "La Lune s'éloigne de la Terre de 3,8 cm par an à cause des effets de marée. Dans ses cratères polaires en ombre permanente, la température descend à −248 °C — parmi les endroits les plus froids du système solaire, plus froids que Pluton ! De la glace d'eau y a été confirmée par la sonde LCROSS en 2009.",
    isRealtime: false,
    dataSource: "verified",
    dayLabel: "jours terrestres",
    dayDuration: "29,53 jours terrestres (synodique)",
    yearProgress: "Mois synodique 29,53j · Récession 3,8 cm/an",
    seasons:
      "Pas de saisons notables. L'inclinaison axiale de la Lune est de 1,54° par rapport à l'écliptique. Les variations de température dépendent uniquement de l'ensoleillement local (jour/nuit de ~14,8 jours chacun).",
    // Prévision 29 mars → 4 avril 2026 (NL 19/03 → âge 10→16 j)
    // illum : 76 → 85 → 92 → 97 → 99 → 100 → 98 %
    // Pleine Lune ≈ 3 avril (âge ~14,77 j)
    // High = face éclairée (subsolar scale) / Low = bord sombre (dusk → deep night)
    forecast: [
      { day: "d1", icon: "🌔", condition: "Gibbeuse croissante · 76 %", high: 96, low: -159 },
      { day: "d2", icon: "🌔", condition: "Gibbeuse croissante · 85 %", high: 108, low: -162 },
      { day: "d3", icon: "🌔", condition: "Gibbeuse croissante · 92 %", high: 117, low: -165 },
      { day: "d4", icon: "🌔", condition: "Gibbeuse croissante · 97 %", high: 123, low: -168 },
      { day: "d5", icon: "🌕", condition: "Quasi pleine · 99 %", high: 126, low: -171 },
      { day: "d6", icon: "🌕", condition: "Pleine Lune · 100 %", high: 127, low: -173 },
      { day: "d7", icon: "🌖", condition: "Gibbeuse décroissante · 98 %", high: 124, low: -169 },
    ],
  },

  // ═══════════════════ MARS ═══════════════════
  // Tilt 25,19° → 4 saisons. Ls ≈ 240° → automne boréal avancé.
  // tempDay/tempNight : données Curiosity (Gale Crater ~4,5°S) et InSight.
  //   Midi équatorial : jusqu'à +20 °C (sol d'été)
  //   Pré-aube équatorial : −73 à −95 °C selon saison
  // seasonalAmplitude = 30 °C (eccentricité 0,093 amplifie les saisons)
  // Décalage Ls=240° : 30×sin(240°) = 30×(−0,866) ≈ −26 °C
  //   → high courant ≈ 20−26 = −6 °C / low ≈ −80−26 = −106 °C
  // Sources : NASA InSight, Curiosity REMS, climate.mars.nasa.gov
  {
    slug: "mars",
    name: "Mars",
    emoji: "♂",
    color: "#FF453A",
    colorSecondary: "#D63031",
    colorTertiary: "#FF6B6B",
    dayLengthInEarthDays: 1.02749,
    yearLengthInEarthDays: 686.971,
    axialTilt: 25.19,
    referenceLs: 240,
    referenceLocalHour: 14,
    avgTemp: -65,
    minTemp: -153,
    maxTemp: 20,
    tempDay: 20,           // pic équatorial, été austral/périhélie (Curiosity)
    tempNight: -80,        // creux pré-aube équatorial (InSight/Curiosity moyen)
    seasonalAmplitude: 30, // ±°C ; fort car excentricité 0,093 + tilt 25°
    condition: "Automne boréal — ciel voilé de poussière",
    conditionIcon: "🌪️",
    wind: "7–35 km/h",
    pressure: "6,36 hPa",
    uv: "Index ~7",
    humidity: "0,03 %",
    visibility: "8–40 km",
    feelsLike: "+20 / −80 °C",
    sunrise: "06:12 LMST",
    sunset: "18:40 LMST",
    funFact:
      "Mars est la seule planète où l'on peut consulter une vraie météo : Curiosity et Perseverance transmettent température, pression et vent chaque sol. Le ciel martien est rose-saumon le jour (poussière de fer) et bleu autour du Soleil au coucher — l'inverse de la Terre !",
    isRealtime: true,
    dataSource: "realtime",
    dayLabel: "jours terrestres",
    dayDuration: "24h 39min 35s (1 sol)",
    yearProgress: "687 jours par orbite · Sol ≈ 24h 39m · Excentricité 0,093",
    seasons:
      "4 saisons marquées (inclinaison 25,19°, similaire à la Terre). Actuellement automne boréal (Ls ≈ 240°). L'orbite excentrique (e = 0,093) rend l'hiver austral plus long et plus froid. Les tempêtes de poussière globales surviennent pendant le printemps/été austral.",
    // Prévision : Ls=240° → décalage −26 °C
    // High ≈ −6 °C ± bruit météo | Low ≈ −106 °C ± bruit météo
    forecast: [
      { day: "d1", icon: "🌪️", condition: "Poussière globale", high: -4, low: -103 },
      { day: "d2", icon: "🌤️", condition: "Éclaircie partielle", high: -2, low: -100 },
      { day: "d3", icon: "🌪️", condition: "Tempête locale", high: -7, low: -107 },
      { day: "d4", icon: "🌫️", condition: "Brume de givre", high: -5, low: -104 },
      { day: "d5", icon: "☀️", condition: "Ciel dégagé", high: -1, low: -99 },
      { day: "d6", icon: "💨", condition: "Vent de sable", high: -8, low: -108 },
      { day: "d7", icon: "🌤️", condition: "Éclaircie", high: -3, low: -102 },
    ],
  },

  // ═══════════════════ JUPITER ═══════════════════
  // Tilt 3,13° < 5° → aucune saison. Niveau 1 bar = référence "surface".
  // Pas de cycle diurne mesurable à 1 bar : chaleur interne domine (1,67×).
  // tempDay ≈ tempNight ± 3 °C (variabilité météo des bandes nuageuses).
  // Sources : NASA NSSDC Jupiter Fact Sheet, JPL 40-year study (2023)
  {
    slug: "jupiter",
    name: "Jupiter",
    emoji: "♃",
    color: "#BF8A30",
    colorSecondary: "#8B5E3C",
    colorTertiary: "#D4A056",
    dayLengthInEarthDays: 0.41354,
    yearLengthInEarthDays: 4332.59,
    axialTilt: 3.13,
    referenceLs: 0,
    referenceLocalHour: 12,
    avgTemp: -108,
    minTemp: -163,
    maxTemp: -75,
    tempDay: -105,         // 1 bar, bandes actives (légèrement plus chaud)
    tempNight: -111,       // 1 bar, zones calmes (légèrement plus froid)
    seasonalAmplitude: 2,  // tilt 3,13° → quasi nul
    condition: "Grande Tache Rouge active",
    conditionIcon: "🌀",
    wind: "360–644 km/h",
    pressure: "2 000–6 000 hPa",
    uv: "Index ~0,04",
    humidity: "Traces H₂O",
    visibility: "0 km",
    feelsLike: "−105 / −111 °C",
    sunrise: "Toutes les 9h 56min",
    sunset: "~4h 58min après",
    funFact:
      "La Grande Tache Rouge est un anticyclone 1,3× plus large que la Terre qui fait rage depuis au moins 190 ans. Elle rétrécit : 41 000 km en 1880, 16 500 km aujourd'hui. Jupiter émet plus de chaleur qu'elle n'en reçoit du Soleil et possède 101 lunes connues.",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "9h 55min 30s (rotation la + rapide)",
    yearProgress: "4 333j par orbite · Rotation la + rapide · 101 lunes",
    seasons:
      "Saisons quasi inexistantes. L'inclinaison axiale de 3,13° est trop faible pour créer des variations saisonnières significatives. La convection interne répartit l'énergie uniformément.",
    forecast: [
      { day: "d1", icon: "🌀", condition: "Tache Rouge active", high: -105, low: -111 },
      { day: "d2", icon: "⛈️", condition: "Méga-orage", high: -104, low: -112 },
      { day: "d3", icon: "🌀", condition: "Anticyclone", high: -107, low: -113 },
      { day: "d4", icon: "💨", condition: "Jet stream", high: -103, low: -110 },
      { day: "d5", icon: "⛈️", condition: "Super-éclairs", high: -109, low: -114 },
      { day: "d6", icon: "🌀", condition: "Vortex polaires", high: -106, low: -112 },
      { day: "d7", icon: "💨", condition: "Bandes actives", high: -105, low: -111 },
    ],
  },

  // ═══════════════════ SATURNE ═══════════════════
  // Tilt 26,73° → saisons prononcées (~7,4 ans chacune). Ls ≈ 190° → début automne boréal.
  // Niveau 1 bar. Émission interne ~1,8–2,5×. Pas de cycle diurne à 1 bar.
  // Décalage Ls=190° : 3×sin(190°) = 3×(−0,174) ≈ −0,5 °C (presque nul, équinoxe récent)
  // Sources : NASA NSSDC Saturn Fact Sheet, Cassini CIRS
  {
    slug: "saturne",
    name: "Saturne",
    emoji: "♄",
    color: "#E8C96B",
    colorSecondary: "#C4A35A",
    colorTertiary: "#8B7355",
    dayLengthInEarthDays: 0.44002,
    yearLengthInEarthDays: 10759.22,
    axialTilt: 26.73,
    referenceLs: 190,
    referenceLocalHour: 12,
    avgTemp: -139,
    minTemp: -185,
    maxTemp: -122,
    tempDay: -137,         // 1 bar, légèrement plus actif
    tempNight: -141,       // 1 bar, zones plus calmes
    seasonalAmplitude: 3,  // ±°C troposphère (Cassini CIRS, ~2–5 K observés)
    condition: "Automne boréal — hexagone polaire stable",
    conditionIcon: "🔷",
    wind: "1 800 km/h",
    pressure: ">10 000 hPa",
    uv: "Index ~0,01",
    humidity: "Traces H₂O",
    visibility: "0 km",
    feelsLike: "−137 / −141 °C",
    sunrise: "Toutes les 10h 34min",
    sunset: "~5h 17min après",
    funFact:
      "Saturne est la seule planète moins dense que l'eau (0,687 g/cm³) — elle flotterait dans une baignoire assez grande ! Son hexagone polaire Nord est un jet stream de 30 000 km de diamètre dont chaque côté (14 500 km) est plus large que la Terre. Saturne a 285+ lunes connues — le record du système solaire.",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "10h 33min 38s",
    yearProgress: "10 759j par orbite · Densité < eau · 285+ lunes",
    seasons:
      "Saisons prononcées (inclinaison 26,73°, similaire à la Terre). Chaque saison dure ~7,4 ans terrestres. Début d'automne boréal (équinoxe en mai 2025). Les tempêtes « Great White Spot » surviennent ~tous les 29 ans.",
    forecast: [
      { day: "d1", icon: "🔷", condition: "Hexagone stable", high: -137, low: -141 },
      { day: "d2", icon: "💨", condition: "Super-vents", high: -136, low: -142 },
      { day: "d3", icon: "⛈️", condition: "Orage profond", high: -139, low: -143 },
      { day: "d4", icon: "🔷", condition: "Vortex polaire", high: -138, low: -141 },
      { day: "d5", icon: "💨", condition: "Jet stream", high: -137, low: -142 },
      { day: "d6", icon: "⛈️", condition: "Foudre profonde", high: -140, low: -144 },
      { day: "d7", icon: "🔷", condition: "Hexagone persistant", high: -138, low: -141 },
    ],
  },

  // ═══════════════════ URANUS ═══════════════════
  // Tilt 82,23° → saisons extrêmes (42 ans de jour/nuit par pôle).
  // Ls ≈ 81° → fin de printemps boréal. Solstice d'été nord en 2028.
  // Température 1 bar : ~−195 °C (78 K). Paradoxe : chaleur interne quasi nulle
  //   (0,042 W/m²) → planète la plus froide malgré position entre Jupiter et Neptune.
  // Décalage Ls=81° : 2×sin(81°) = 2×0,988 ≈ +2 °C → high≈−210, low≈−214
  // Sources : NASA Science Uranus Facts, Oxford/NASA 2023
  {
    slug: "uranus",
    name: "Uranus",
    emoji: "⛢",
    color: "#64D2FF",
    colorSecondary: "#30B0C7",
    colorTertiary: "#0A84FF",
    dayLengthInEarthDays: 0.71833,
    yearLengthInEarthDays: 30688.5,
    axialTilt: 82.23,
    referenceLs: 81,
    referenceLocalHour: 12,
    avgTemp: -214,
    minTemp: -224,
    maxTemp: -197,
    tempDay: -212,         // 1 bar, zones légèrement actives
    tempNight: -216,       // 1 bar, zones calmes (écart ~4 °C, météo interne)
    seasonalAmplitude: 2,  // faible signal à 1 bar malgré tilt extrême (chaleur interne ≈ 0)
    condition: "Fin de printemps boréal — pôle vers le Soleil",
    conditionIcon: "🧊",
    wind: "360–900 km/h",
    pressure: "1 000 hPa",
    uv: "Index ~0,003",
    humidity: "~0 %",
    visibility: "0 km",
    feelsLike: "−212 / −216 °C",
    sunrise: "Toutes les 17h 14min",
    sunset: "~8h 37min après",
    funFact:
      "Uranus tourne sur le côté avec une inclinaison de 82,23°, probablement suite à l'impact d'une proto-planète de la taille de la Terre il y a 3-4 milliards d'années. C'est la planète la plus froide du système solaire (−224 °C) malgré le fait que Neptune soit plus éloignée — mystère : Uranus ne produit presque aucune chaleur interne (0,042 W/m²).",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "17h 14min 24s (rétrograde)",
    yearProgress: "30 689j par orbite · Inclinaison 82° · Solstice N 2028",
    seasons:
      "Saisons les plus extrêmes du système solaire (inclinaison 82,23°). Chaque pôle reçoit 42 ans de soleil continu puis 42 ans de nuit. Fin de printemps boréal — le pôle Nord pointe presque vers le Soleil (solstice en 2028). L'équateur est curieusement plus chaud que les pôles éclairés.",
    forecast: [
      { day: "d1", icon: "🧊", condition: "Glacial global", high: -210, low: -214 },
      { day: "d2", icon: "💨", condition: "Vent CH₄", high: -209, low: -214 },
      { day: "d3", icon: "🧊", condition: "Méthane givrant", high: -212, low: -216 },
      { day: "d4", icon: "💨", condition: "Tempête record", high: -209, low: -213 },
      { day: "d5", icon: "🧊", condition: "Ultra-froid", high: -213, low: -217 },
      { day: "d6", icon: "💨", condition: "Vents rétrogrades", high: -210, low: -215 },
      { day: "d7", icon: "🧊", condition: "Nuit polaire sud", high: -212, low: -216 },
    ],
  },

  // ═══════════════════ NEPTUNE ═══════════════════
  // Tilt 28,32° → saisons (~40 ans chacune). Ls ≈ 46° → milieu printemps boréal.
  // Température 1 bar : ~−200 °C (72 K). Chaleur interne ~2,61× (0,433 W/m²).
  // Plus chaude qu'Uranus malgré 30 UA vs 20 UA : chaleur interne résiduelle.
  // Décalage Ls=46° : 2×sin(46°) = 2×0,719 ≈ +1 °C → high≈−198, low≈−202
  // Sources : NASA NSSDC Neptune Fact Sheet, Voyager 2 radio science (1989)
  {
    slug: "neptune",
    name: "Neptune",
    emoji: "♆",
    color: "#5E5CE6",
    colorSecondary: "#3634A3",
    colorTertiary: "#BF5AF2",
    dayLengthInEarthDays: 0.67125,
    yearLengthInEarthDays: 60182,
    axialTilt: 28.32,
    referenceLs: 46,
    referenceLocalHour: 12,
    avgTemp: -201,
    minTemp: -218,
    maxTemp: -190,
    tempDay: -199,         // 1 bar, zones actives
    tempNight: -203,       // 1 bar, zones calmes
    seasonalAmplitude: 2,  // signal saisonnier faible à 1 bar (corrélé au cycle solaire)
    condition: "Printemps boréal — vents supersoniques",
    conditionIcon: "💨",
    wind: "2 100 km/h",
    pressure: "1 000 hPa",
    uv: "Index ~0,001",
    humidity: "Traces CH₄/H₂O",
    visibility: "0 km",
    feelsLike: "−199 / −203 °C",
    sunrise: "Toutes les 16h 7min",
    sunset: "~8h après",
    funFact:
      "Neptune possède les vents les plus rapides du système solaire : 2 100 km/h (Mach 1,7), alimentés par une source d'énergie interne — elle émet 2,61× plus d'énergie qu'elle ne reçoit du Soleil. En 2023, les nuages de haute altitude ont mystérieusement disparu, corrélés au cycle solaire.",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "16h 6min 36s",
    yearProgress: "60 182j par orbite · Vents record 2 100 km/h · Périhélie 2042",
    seasons:
      "Saisons comparables à la Terre (inclinaison 28,32°). Chaque saison dure ~40 ans terrestres. Milieu du printemps boréal (équinoxe N ≈ 2005). L'activité nuageuse est corrélée au cycle solaire de 11 ans en plus des saisons.",
    forecast: [
      { day: "d1", icon: "💨", condition: "Vents 2 100 km/h", high: -198, low: -203 },
      { day: "d2", icon: "🌀", condition: "Tache sombre", high: -197, low: -202 },
      { day: "d3", icon: "💨", condition: "Supersonique", high: -200, low: -204 },
      { day: "d4", icon: "⛈️", condition: "Orage CH₄", high: -199, low: -203 },
      { day: "d5", icon: "💨", condition: "Jet polaire", high: -198, low: -202 },
      { day: "d6", icon: "🌀", condition: "Vortex éphémère", high: -200, low: -204 },
      { day: "d7", icon: "💨", condition: "Cisaillement", high: -199, low: -203 },
    ],
  },

  // ═══════════════════ PLUTON ═══════════════════
  // Tilt 119,51° (rétrograde, effectif 60,49°) → saisons extrêmes.
  // Corps sans atmosphère significative → h_pic = 12h.
  // tempDay = −218 °C (surface éclairée, New Horizons 2015)
  // tempNight = −238 °C (face sombre, radio thermique New Horizons)
  // seasonalAmplitude = 12 °C (eccentricité 29,7–49,3 UA → flux solaire ×2,8)
  // Décalage Ls=55° (isRetrograde → saison australe) : 12×sin(55°) ≈ +10 °C
  // → high ≈ −208, low ≈ −228
  // Sources : New Horizons Science (Gladstone 2016), Climate of Pluto (Wikipedia)
  {
    slug: "pluton",
    name: "Pluton",
    emoji: "♇",
    color: "#AC8E68",
    colorSecondary: "#6D4C41",
    colorTertiary: "#8D6E63",
    dayLengthInEarthDays: 6.387,
    yearLengthInEarthDays: 90560,
    axialTilt: 119.51,
    referenceLs: 55,
    referenceLocalHour: 14,
    avgTemp: -229,
    minTemp: -240,
    maxTemp: -218,
    tempDay: -218,         // surface éclairée (New Horizons, Gladstone 2016)
    tempNight: -238,       // surface sombre (radio thermique New Horizons)
    seasonalAmplitude: 12, // ±°C orbitaux (périhélie 1989 → apogée 2113)
    condition: "Printemps austral — sublimation N₂ active",
    conditionIcon: "❄️",
    wind: "~2 km/h",
    pressure: "0,01 hPa",
    uv: "Index ~0",
    humidity: "0 %",
    visibility: "~50 km",
    feelsLike: "−218 / −238 °C",
    sunrise: "Tous les 6,39 j",
    sunset: "~3,2 j après lever",
    funFact:
      "Depuis sa découverte en 1930, Pluton n'a même pas terminé un tiers de son orbite (248 ans). Sputnik Planitia, son « cœur » de 1 000 km, est un bassin d'azote gelé si jeune (< 10 millions d'années) qu'il n'a aucun cratère visible. Pluton et Charon sont tidally locked mutuellement — unique dans le système solaire.",
    isRealtime: false,
    dayLabel: "jours terrestres",
    dayDuration: "6,387 jours terrestres (rétrograde)",
    yearProgress: "90 560j par orbite · 15 % depuis le périhélie de 1989",
    seasons:
      "Saisons extrêmes (inclinaison 119,51°). Aux solstices, un quart de la surface est en jour continu. L'azote gèle dans les zones ombragées et se sublime côté soleil. L'atmosphère gonfle au périhélie et se condense en s'éloignant du Soleil.",
    // Jour plutonien = 6,39 j terrestres → sur 7 j on traverse ~1,1 cycle complet
    forecast: [
      { day: "d1", icon: "❄️", condition: "Sublimation N₂", high: -208, low: -228 },
      { day: "d2", icon: "🌫️", condition: "Brume azotée", high: -210, low: -230 },
      { day: "d3", icon: "❄️", condition: "Gel CO", high: -207, low: -227 },
      { day: "d4", icon: "🌫️", condition: "Brume CH₄", high: -211, low: -231 },
      { day: "d5", icon: "❄️", condition: "Neige d'azote", high: -208, low: -228 },
      { day: "d6", icon: "❄️", condition: "Ultra-froid", high: -212, low: -232 },
      { day: "d7", icon: "🌫️", condition: "Brume N₂ haute", high: -209, low: -229 },
    ],
  },
];

/** Retrouver une planète par son slug */
export function getPlanetBySlug(slug: string): PlanetData | undefined {
  return planets.find((p) => p.slug === slug);
}
