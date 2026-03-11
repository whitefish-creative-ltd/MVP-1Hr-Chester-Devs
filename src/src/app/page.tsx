import { getAllBeaches, getGlassTypesForBeach } from "@/lib/db";
import BeachCard from "@/components/BeachCard";
import MapWrapper from "@/components/MapWrapper";

export default function HomePage() {
  const beaches = getAllBeaches();

  const beachesWithGlass = beaches.map((beach) => {
    const glassTypes = getGlassTypesForBeach(beach.id);
    return {
      beach,
      topGlass: glassTypes.map((g) => ({
        colour: g.colour,
        hex_code: g.hex_code,
        rarity: g.rarity,
      })),
    };
  });

  const regions = [...new Set(beaches.map((b) => b.region))];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-cyan-50 to-background pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Sea Glass on{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-500">
              UK Beaches
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Discover the best beaches for sea glass hunting across England,
            Scotland, Wales, and Northern Ireland. Browse {beaches.length}{" "}
            beaches with glass types, rarity info, and accessibility details.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="max-w-6xl mx-auto px-4 -mt-2 mb-12">
        <MapWrapper beaches={beaches} />
      </section>

      {/* Beach listings by region */}
      <section className="max-w-6xl mx-auto px-4">
        {regions.map((region) => {
          const regionBeaches = beachesWithGlass.filter(
            (b) => b.beach.region === region
          );
          return (
            <div key={region} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {region}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regionBeaches.map(({ beach, topGlass }) => (
                  <BeachCard
                    key={beach.id}
                    beach={beach}
                    topGlass={topGlass}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
