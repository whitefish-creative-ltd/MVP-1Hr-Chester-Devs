import { notFound } from "next/navigation";
import Link from "next/link";
import { getBeachBySlug, getGlassTypesForBeach, getAllBeaches } from "@/lib/db";
import GlassSwatch from "@/components/GlassSwatch";
import MapWrapper from "@/components/MapWrapper";

export function generateStaticParams() {
  const beaches = getAllBeaches();
  return beaches.map((beach) => ({ slug: beach.slug }));
}

interface BeachPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BeachPage({ params }: BeachPageProps) {
  const { slug } = await params;
  const beach = getBeachBySlug(slug);

  if (!beach) {
    notFound();
  }

  const glassTypes = getGlassTypesForBeach(beach.id);

  const likelihoodOrder: Record<string, number> = {
    Likely: 1,
    Possible: 2,
    "Rare Find": 3,
  };

  const sortedGlass = [...glassTypes].sort(
    (a, b) => (likelihoodOrder[a.likelihood] || 4) - (likelihoodOrder[b.likelihood] || 4)
  );

  const likelihoodColours: Record<string, string> = {
    Likely: "bg-green-100 text-green-800",
    Possible: "bg-yellow-100 text-yellow-800",
    "Rare Find": "bg-orange-100 text-orange-800",
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-cyan-50 to-background pt-8 pb-6">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            href="/"
            className="text-sm text-cyan-600 hover:text-cyan-800 mb-4 inline-block"
          >
            &larr; Back to all beaches
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {beach.name}
          </h1>
          <p className="text-lg text-gray-500">
            {beach.location} &middot; {beach.region}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Map */}
        <div className="mb-8">
          <MapWrapper
            beaches={[beach]}
            center={[beach.latitude, beach.longitude]}
            zoom={13}
            className="h-[300px] w-full rounded-xl"
            singleBeach
          />
        </div>

        {/* Description and History */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">About</h2>
            <p className="text-gray-600">{beach.description}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">History</h2>
            <p className="text-gray-600">{beach.history}</p>
          </div>
        </div>

        {/* Accessibility */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Accessibility &amp; Facilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoRow label="Path Difficulty" value={beach.path_difficulty} />
            <InfoRow
              label="Family Friendly"
              value={beach.family_friendly ? "Yes" : "Not recommended for young children"}
            />
            <InfoRow label="Parking" value={beach.parking} />
            <InfoRow label="Wheelchair Access" value={beach.wheelchair} />
            <InfoRow label="Facilities" value={beach.facilities} />
            <InfoRow label="Dogs" value={beach.dogs} />
            <InfoRow label="Public Transport" value={beach.public_transport} />
          </div>
        </div>

        {/* Sea Glass Types */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Sea Glass Found Here
          </h2>
          <div className="space-y-4">
            {sortedGlass.map((glass) => (
              <div
                key={glass.glass_type_id}
                className="flex items-start gap-4 p-3 rounded-lg bg-gray-50"
              >
                <div
                  className="w-10 h-10 rounded-full border-2 border-white shadow-md flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: glass.hex_code }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-900">{glass.colour}</span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${likelihoodColours[glass.likelihood] || "bg-gray-100 text-gray-800"}`}
                    >
                      {glass.likelihood}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {glass.rarity} &middot; Originally: {glass.source}
                  </p>
                  {glass.notes && (
                    <p className="text-sm text-gray-600 mt-1">{glass.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="text-sm text-gray-900 mt-0.5">{value}</dd>
    </div>
  );
}
