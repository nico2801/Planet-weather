import type { NasaMarsData } from "@/types/planet";

const NASA_API_URL =
  "https://api.nasa.gov/insight_weather/?api_key=DEMO_KEY&feedtype=json&ver=1.0";

/** Données Mars de secours si l'API NASA est indisponible */
const FALLBACK_MARS: NasaMarsData = {
  minTemp: -95,
  maxTemp: -15,
  pressure: 730,
  windSpeed: 17,
};

/**
 * Récupère les données météo Mars depuis l'API NASA InSight.
 * Retourne un fallback réaliste en cas d'échec.
 */
export async function fetchMarsWeather(): Promise<NasaMarsData> {
  try {
    const res = await fetch(NASA_API_URL, { next: { revalidate: 3600 } });

    if (!res.ok) {
      return FALLBACK_MARS;
    }

    const data: Record<string, unknown> = await res.json();
    const solKeys = data["sol_keys"] as string[] | undefined;

    if (!solKeys || solKeys.length === 0) {
      return FALLBACK_MARS;
    }

    // Récupérer le dernier sol disponible
    const lastSol = solKeys[solKeys.length - 1];
    const solData = data[lastSol] as Record<string, Record<string, number>> | undefined;

    if (!solData) {
      return FALLBACK_MARS;
    }

    return {
      minTemp: solData.AT?.mn ?? FALLBACK_MARS.minTemp,
      maxTemp: solData.AT?.mx ?? FALLBACK_MARS.maxTemp,
      pressure: solData.PRE?.av ?? FALLBACK_MARS.pressure,
      windSpeed: solData.HWS?.av ?? FALLBACK_MARS.windSpeed,
    };
  } catch {
    // En cas d'erreur réseau, on retourne le fallback
    return FALLBACK_MARS;
  }
}
