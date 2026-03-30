import { notFound } from "next/navigation";
import { planets, getPlanetBySlug } from "@/lib/planets";
import PlanetCard from "@/components/PlanetCard";
import ForecastSection from "@/components/ForecastSection";
import WeatherGrid from "@/components/WeatherGrid";

/** Génère les routes statiques pour chaque planète */
export function generateStaticParams() {
  return planets.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const planet = getPlanetBySlug(slug);
  if (!planet) return { title: "Planète introuvable" };
  return {
    title: `${planet.name} — Planet Weather`,
    description: `Météo actuelle sur ${planet.name} : ${planet.avgTemp}°C, ${planet.condition}`,
  };
}

export default async function PlanetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const planet = getPlanetBySlug(slug);

  if (!planet) {
    notFound();
  }

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${planet.color}25 0%, ${planet.colorSecondary}15 30%, #09090b 60%)`,
      }}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-col px-4 pb-12">
        {/* Lien retour */}
        <a
          href="/"
          className="inline-flex items-center gap-1 pb-2 pt-4 text-sm text-white/50 transition-colors hover:text-white"
        >
          ← Toutes les planètes
        </a>

        {/* En-tête météo */}
        <PlanetCard planet={planet} />

        {/* Prévisions quotidiennes */}
        <ForecastSection
          forecast={planet.forecast}
          color={planet.color}
          colorSecondary={planet.colorSecondary}
          slug={planet.slug}
        />

        {/* Grille de détails */}
        <div className="mt-3">
          <WeatherGrid planet={planet} />
        </div>

        {/* Fun fact */}
        <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/40">
            💡 Le saviez-vous ?
          </p>
          <p className="text-sm leading-relaxed text-white/70">{planet.funFact}</p>
        </div>
      </div>
    </div>
  );
}
