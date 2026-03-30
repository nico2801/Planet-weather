# Planet Weather — Météo Interplanétaire

Application météo du système solaire en temps réel, style Apple Weather. Affiche la température instantanée, la phase lunaire, les saisons planétaires et les prévisions sur 7 jours terrestres pour 11 corps célestes.

**Stack :** Next.js 16.2.1 · React 19 · TypeScript strict · Tailwind CSS 4 · Framer Motion 12 · Langue : FR

---

## Démarrage

```bash
npm run dev   # http://localhost:3000
npm run build
npm start
```

---

## Architecture

```
lib/planets.ts          → données statiques de tous les corps célestes
lib/planetary-time.ts   → calculs temps / saisons / température / phase lunaire
lib/nasa.ts             → API NASA InSight (Mars en temps réel)
types/planet.ts         → interfaces PlanetData, ForecastDay, NasaMarsData
app/page.tsx            → page d'accueil (sélecteur de planète)
app/planet/[slug]/      → pages statiques par planète (SSG)
components/PlanetCard.tsx      → carte principale avec température live
components/PlanetaryClock.tsx  → horloge planétaire + saison/phase
components/PlanetOrb.tsx       → rendu SVG 3D interactif avec parallax
components/ForecastSection.tsx → prévisions 7 jours
components/WeatherGrid.tsx     → grille de détails météo
components/ForecastRow.tsx     → ligne de prévision avec barre de température
```

---

## Modèle de température instantanée

La température affichée dans `PlanetCard` est calculée dynamiquement (mise à jour toutes les 10 secondes) par `getCurrentTemp()` dans [lib/planetary-time.ts](lib/planetary-time.ts).

### Formule générale

```
T(h, Ls) = T_mean
         + A_diurne × cos(2π × (h − h_pic) / 24)
         + A_saison × sin(Ls × π / 180)
```

| Terme | Valeur | Description |
|---|---|---|
| `T_mean` | `(tempDay + tempNight) / 2` | Moyenne jour/nuit |
| `A_diurne` | `(tempDay − tempNight) / 2` | Amplitude du cycle diurne |
| `h_pic` | 14h (atmosphère) / 12h (sans atmo.) | Heure du pic thermique |
| `A_saison` | `seasonalAmplitude` | Amplitude saisonnière ±°C |
| `Ls` | Longitude solaire courante (°) | 0°=équinoxe, 90°=solstice été |

Le décalage `h_pic = 14h` modélise l'inertie thermique atmosphérique (le sol se réchauffe ~2h après midi solaire). Pour les corps sans atmosphère (Mercure, Lune, Pluton), `h_pic = 12h` (pic au midi solaire exact, NASA LRO Diviner).

### Cas particulier : Lune

La Lune a un cycle thermique sur 29,53 jours terrestres (un jour lunaire). `tempDay` et `tempNight` sont recalculés à chaque mise à jour depuis `getMoonPhaseInfo()` selon la phase lunaire courante :

- Face éclairée : interpolation +127°C (subsolar) selon la fraction illuminée
- Face sombre : −130°C juste après coucher (dusk), jusqu'à −173°C en nuit profonde

---

## Calcul du temps planétaire (`getPlanetaryTime`)

**Époque :** 1er janvier, an 0, 00:00 UTC = An 0, Jour 1, 00h00 pour toutes les planètes.

```
EPOCH_TO_2000 = 730 485 j   (an 0 → 1er janv. 2000, grégorien proleptique, vérifié JDN)

totalEarthDays    = EPOCH_TO_2000 + (Date.now() − Date.UTC(2000,0,1)) / 86_400_000
year              = floor(totalEarthDays / yearLengthInEarthDays)
earthDaysInYear   = totalEarthDays − year × yearLengthInEarthDays
day               = floor(earthDaysInYear / dayLengthInEarthDays) + 1
dayFraction       = ((totalEarthDays / dayLengthInEarthDays) % 1 + 1) % 1
hours             = floor(dayFraction × 24)
minutes           = floor((dayFraction × 24 × 60) % 60)
```

---

## Calcul des saisons (`getSeasonInfo`)

**Date de référence :** `Date.UTC(2026, 2, 29)` = 29 mars 2026 (date de lancement).

```
daysSinceRef = (Date.now() − ref) / 86_400_000
lsDrift      = (daysSinceRef / yearLengthInEarthDays) × 360°
ls           = (((referenceLs + lsDrift) % 360) + 360) % 360
```

**Règles d'axial tilt :**
- `effectiveTilt = tilt > 90° ? (180 − tilt) : tilt`
- `effectiveTilt < 5°` → "Aucune saison" (Mercure, Lune, Jupiter, Vénus, Soleil)
- `tilt > 90°` → rétrograde → hémisphère N/S inversé (Vénus, Pluton)

**Découpage (hémisphère boréal) :**

| Ls | Saison |
|---|---|
| 0–90° | Printemps boréal 🌱 |
| 90–180° | Été boréal ☀️ |
| 180–270° | Automne boréal 🍂 |
| 270–360° | Hiver boréal ❄️ |

---

## Phase lunaire (`getMoonPhaseInfo`)

**Référence :** Nouvelle Lune du **19 mars 2026 à 02:23 UTC** (vérifiée astronomiquement, TimeandDate / MoonGiant).

```
SYNODIC     = 29,53059 j
ageDays     = ((Date.now() − newMoonRef) mod (SYNODIC × ms/j)) / ms/j
illumination = (1 − cos(2π × ageDays / SYNODIC)) / 2
```

**Phase au 29 mars 2026 :** 🌔 Gibbeuse croissante, âge ~10,0 jours, ~76% illuminée (Pleine Lune le ~3 avril 2026).

---

## Données planétaires

Sources : **Wikipedia recoupé NASA NSSDC / ESA / JPL / LRO Diviner**. Températures en °C.

| Corps | `tempDay` | `tempNight` | `seasonalAmplitude` | `referenceLs` | Source principale |
|---|---|---|---|---|---|
| Soleil | 5 505 | 5 505 | 5 | 0 | NASA NSSDC / IAU |
| Mercure | +430 | −180 | 0 | 0 | NASA NSSDC Mercury Fact Sheet |
| Vénus | +465 | +463 | 0 | 0 | NASA / Nature Sci. Rep. 2012 |
| Terre | +12 | +3 | 12 | 9 | ERA5/NOAA NH mars (land+ocean) |
| Lune | +96* | −159* | 0 | 0 | NASA LRO Diviner (Vasavada 2012) |
| Mars | +20 | −80 | 30 | 240 | Curiosity REMS / NASA InSight |
| Jupiter | −105 | −111 | 2 | 0 | NASA NSSDC / JPL 40-yr study |
| Saturne | −137 | −141 | 3 | 190 | NASA NSSDC / Cassini CIRS |
| Uranus | −212 | −216 | 2 | 81 | Voyager 2 / Oxford-NASA 2023 |
| Neptune | −199 | −203 | 2 | 46 | NASA NSSDC / Voyager 2 (1989) |
| Pluton | −218 | −238 | 12 | 55 | New Horizons (Gladstone 2016) |

*Lune : valeurs de fallback. La phase courante remplace ces valeurs dynamiquement.

### Notes sur les choix de valeurs

**Mercure** — `tempDay`/`tempNight` : pic absolu (430°C) et nuit profonde (−180°C). Dans la prévision à 7 jours terrestres, le Soleil avance de **2,05°/jour** (= 360°/175,94j), soit **0,136 h locale/j terr.** En 7 jours terrestres, Mercure ne tourne que de **4 % d'un jour solaire** — la variation de température au point de référence est donc de **~9°C max** (montée lente vers le zénith au 29 mars 2026 : ~11h locale → 420→430°C). Le forecast `high`/`low` est un range de **±1°C par jour**, pas l'écart jour/nuit global.

**Vénus** — Surface isotherme ; ΔT jour/nuit < 2°C grâce à la pression de 93 bar (masse thermique gigantesque). Confirmation expérimentale : Drossart & Encrenaz (2012), Nature Scientific Reports.

**Terre** — `tempDay = +12°C`, `tempNight = +3°C` : moyennes de l'hémisphère nord (land + ocean, ERA5 climatologie 1991-2020, fin mars). `seasonalAmplitude = 12°C` : amplitude annuelle NH (~−2°C en janvier → ~22°C en juillet). Prévisions variées avec alternance réaliste perturbations atlantiques / anticyclones (8–16°C high).

**Mars** — `seasonalAmplitude = 30°C` en raison de l'excentricité orbitale élevée (e = 0,093 ; l'orbite la plus excentrique du système solaire après Mercure). Le décalage au 29 mars 2026 (Ls = 240°, automne boréal) : 30 × sin(240°) = −26°C → high ≈ −6°C / low ≈ −106°C.

**Géantes gazeuses** (Jupiter, Saturne, Uranus, Neptune) — Température à la **couche 1 bar** (référence "surface"). Pas de cycle diurne mesurable : chaleur interne domine. L'écart `tempDay`/`tempNight` (~4-6°C) reflète uniquement la variabilité météorologique des bandes nuageuses, non le cycle solaire.

**Uranus** — Paradoxe thermique : plus froide que Neptune malgré une distance plus courte (20 UA vs 30 UA). Explication : flux de chaleur interne quasi nul (0,042 W/m² vs 0,433 W/m² pour Neptune). Neptune émet 2,61× plus d'énergie qu'elle n'en reçoit.

**Pluton** — `seasonalAmplitude = 12°C` : l'excentricité orbitale massive (29,7–49,3 UA, facteur 2,8 de variation de flux solaire) produit de grandes variations thermiques sur les 248 ans d'orbite. `tempDay` (−218°C) et `tempNight` (−238°C) mesurés par New Horizons en 2015 (radio thermique).

**Soleil** — `yearLengthInEarthDays = 4017` : approximation du cycle d'activité magnétique (~11 ans × 365,25 j ≈ 4018 j), non une orbite réelle. `seasonalAmplitude = 5` simule la variabilité du cycle de taches solaires.

---

## Normalisation barre de prévision (`ForecastRow`)

```
range    = globalMax − globalMin  (min. 1 pour éviter la division par zéro)
leftPct  = ((low − globalMin) / range) × 100%
widthPct = max((high − low) / range × 100%, 4%)   // largeur visuelle minimum
```

---

## Données Mars en temps réel

**API :** `https://api.nasa.gov/insight_weather/?api_key=DEMO_KEY&feedtype=json&ver=1.0`
**Revalidation Next.js :** 3600 s
**Champs :** `AT.mn` (min °C) · `AT.mx` (max °C) · `PRE.av` (pression Pa) · `HWS.av` (vent m/s)

**Fallback :** `minTemp: −95°C · maxTemp: −15°C · pressure: 730 Pa · windSpeed: 17 m/s`

---

## Animations

| Élément | Durée | Paramètres |
|---|---|---|
| PlanetCard | 0,5 s easeOut | y +20→0, opacity 0→1 |
| Forecast/détails | 0,35 s (stagger 50 ms, délai 300 ms) | y +15→0 |
| PlanetOrb entrée | 1,2 s easeOut | scale + opacity |
| Rotation planète | 60 s linear infini | CSS @keyframes |
| Parallax souris | spring stiffness 50, damping 20 | rotateX/Y ±8°, translate ±15 px |
| Mise à jour température & phase | toutes les 10 s | setInterval 10 000 ms |

---

## Choix techniques visuels

### PlanetOrb (background)

Sphère SVG 300×300 viewBox rendue à 400×400px CSS avec :
- **Opacity 40 %** (suffisamment visible sans gêner la lecture)
- **Halo diffus** : `div` 600×600px en `blur-3xl`, opacity 20 %, couleur planétaire — donne une atmosphère lumineuse
- **Parallax** : `useMotionValue` + `useSpring` Framer Motion réagit au `mousemove` (±8° rotateX/Y, ±15px translate)
- **Extras SVG** par planète : anneaux Saturne (ellipse inclinée −20°), Grande Tache Rouge Jupiter, calotte polaire Mars, cratères Lune, couronne + taches Soleil, tache sombre Neptune.

### Sélecteur de planètes (nav)

- `overflow-x-auto` avec **scrollbar stylisée** (4px de haut, blanc 25%, arrondie) — classe `.scrollbar-planet`
- **Sticky** avec `backdrop-blur-xl` + gradient `from-black/60 to-transparent` pour fusionner dans le fond
- Le `div` wrapper sticky est séparé du `nav` overflow pour éviter le bug iOS/Chrome où `overflow-x: auto` + `position: sticky` ne fonctionnent pas ensemble

### Prévision Mercury — pourquoi le range est si faible

Mercure met **176 jours terrestres** pour un jour solaire. En 7 jours terrestres, elle ne tourne que de 4 % — soit ~0,95 h locale. La température au point de référence change de **~1-2°C/jour terrestre**. Le forecast montre donc une **progression lente** de 421°C → 430°C (approche du zénith), avec un range high/low de ±1°C par jour. Ce n'est PAS l'écart jour/nuit global (+430/−180) qui serait vu par un observateur fixe sur 176 jours.

### Phase lunaire au 29 mars 2026

- Nouvelle Lune de référence : **19 mars 2026 02:23 UTC**
- Âge au 29 mars = **10,0 jours** → `illum = (1−cos(2π×10/29,53))/2 ≈ 0,76` → **76 % gibbeuse croissante**
- Pleine Lune : ~3 avril 2026 (âge ~14,8 j)
- Prévision 7 jours : 76% → 85% → 92% → 97% → 99% → 100% → 98%

### Amplitude saisonnière Terre (`seasonalAmplitude = 12`)

L'ancienne valeur (4°C) représentait l'amplitude *globale*. La nouvelle valeur (12°C) représente l'amplitude **NH** (hémisphère nord), ce qui est le contexte pertinent puisque les textes et prévisions sont libellés "boréal". Le NH varie de ~−2°C (janvier) à ~22°C (juillet) en moyenne land+ocean → ±12°C autour de la moyenne ~10°C.

---

## Calibration de l'heure locale (`getLocalHour`)

Le système `getPlanetaryTime` (époque universelle an 0) n'est pas assez précis pour le cycle diurne thermique : une erreur de quelques heures change radicalement la température affichée (surtout sur les corps avec un ΔT jour/nuit > 500°C comme Mercure).

**Solution :** chaque planète a un champ `referenceLocalHour` qui ancre l'heure locale à une date connue.

```
ref         = Date.UTC(2026, 2, 29)      // 29 mars 2026 00:00 UTC
earthDays   = (Date.now() − ref) / 86_400_000
hourAdvance = earthDays × (24 / dayLengthInEarthDays)
localHour   = (referenceLocalHour + hourAdvance) mod 24
```

| Corps | `referenceLocalHour` | Justification |
|---|---|---|
| Soleil | 12 | Isotrope — pas de cycle diurne réel |
| Mercure | 11 | ~11h locale au 29/03/2026 (proche midi, montée vers +430°C) |
| Vénus | 12 | Atmosphère isotherme — pas d'impact |
| **Terre** | **0** | 29/03/2026 00:00 UTC = minuit Greenwich |
| Lune | 16 | Phase lunaire courante (après-midi lunaire) |
| Mars | 14 | ~14h locale (Curiosity REMS calibration) |
| Jupiter–Neptune | 12 | Géantes gazeuses : pas de cycle diurne mesurable |
| Pluton | 14 | Estimation basée sur New Horizons |

---

## Badge de source de données (`dataSource`)

Trois niveaux de confiance affichés dans `PlanetCard` :

| `dataSource` | Badge | Style | Corps concernés |
|---|---|---|---|
| `"realtime"` | 🟢 NASA en direct | Vert + pulse animé | Mars (API InSight) |
| `"verified"` | ✓ Données vérifiées | Bleu | Soleil, Terre, Lune |
| `"estimated"` / absent | Estimations scientifiques | Gris | Mercure, Vénus, Jupiter, Saturne, Uranus, Neptune, Pluton |

Les corps « vérifiés » utilisent des données précises (ERA5/NOAA pour la Terre, LRO Diviner pour la Lune, NASA NSSDC pour le Soleil) dont la marge d'erreur est < 1°C. Les « estimations » sont recoupées Wikipedia / NASA / ESA mais dérivent de modèles ou de mesures ponctuelles (survol unique).

---

## Uranus — lever/coucher du Soleil vs saisons polaires

Uranus a une inclinaison axiale extrême de **82,23°**, ce qui signifie que chaque **pôle** reçoit ~42 ans de lumière continue puis ~42 ans de nuit. Cependant, la **période de rotation** reste de **17h 14min 24s** (rétrograde). Les champs `sunrise`/`sunset` affichent donc la période de rotation (17h 14min) — c'est le cycle jour/nuit à l'**équateur**, pas la durée des saisons polaires (documentée dans le champ `seasons`).

---

## Lever / coucher du Soleil dynamique (`getNextSunEvents`)

Les champs Lever et Coucher de la grille météo sont calculés dynamiquement (mise à jour toutes les 60 secondes) par `getNextSunEvents()` dans `lib/planetary-time.ts`.

### Convention

- **Lever** = heure locale 6:00 (le Soleil passe au-dessus de l'horizon équatorial)
- **Coucher** = heure locale 18:00 (le Soleil passe sous l'horizon équatorial)

### Calcul

```
localHour         = getLocalHour(...)         // heure locale fractionnée 0–24
deltaToSunrise    = (6 − localHour + 24) mod 24     // heures locales jusqu'au lever
deltaToSunset     = (18 − localHour + 24) mod 24    // heures locales jusqu'au coucher
earthHoursToEvent = deltaLocalHours × dayLengthInEarthDays
```

La conversion clé : **1 heure locale = `dayLengthInEarthDays` heures terrestres** (car 24 h locales = 1 jour local = `dayLengthInEarthDays` × 24 h terrestres).

### Affichage

- **Valeur** : compte à rebours en temps terrestre (ex: `4j 7h 5min`, `6h 12min`, `45min`)
- **Détail** : date GMT de l'événement (ex: `2 avr. 07:05 GMT`, `15 sept. 2027 14:22 GMT`)

### Exemples au 29 mars 2026

| Corps | Heure locale | Prochain lever | Prochain coucher |
|---|---|---|---|
| Terre | ~0h (minuit) | ~6h | ~18h |
| Mercure | ~11h | ~139j (19h loc. × 7,3j/h) | ~51j (7h loc. × 7,3j/h) |
| Lune | ~16h | ~17j (14h loc. × 1,23j/h) | ~2,5j (2h loc. × 1,23j/h) |
| Mars | ~14h | ~16h (16h loc. × 1,03j/h) | ~4h (4h loc. × 1,03j/h) |

**Cas particulier : Soleil** — pas de lever/coucher (affiche "—").
