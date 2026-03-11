import { getAllGlassTypes } from "@/lib/db";
import GlassSwatch from "@/components/GlassSwatch";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sea Glass Colour Guide — SeaGlass UK",
  description:
    "Learn about the different colours of sea glass, their rarity, and what they originally were. From common white and green to extremely rare red and orange.",
};

export default function GuidePage() {
  const glassTypes = getAllGlassTypes();

  const grouped = {
    Common: glassTypes.filter((g) => g.rarity === "Common"),
    Uncommon: glassTypes.filter((g) => g.rarity === "Uncommon"),
    Rare: glassTypes.filter((g) => g.rarity === "Rare"),
    "Extremely Rare": glassTypes.filter((g) => g.rarity === "Extremely Rare"),
  };

  const rarityInfo: Record<string, string> = {
    Common:
      "You'll find these on almost every visit to a sea glass beach. They come from the most widely produced types of glass — bottles, jars, and windows.",
    Uncommon:
      "Found regularly but not on every visit. These colours come from less common bottle types and older glass production methods.",
    Rare:
      "A great find on any trip. These colours often come from specific historical sources like Victorian poison bottles or old industrial glass.",
    "Extremely Rare":
      "The holy grail of sea glass hunting. Finding one of these is a story worth telling. Some collectors search for years before finding certain colours.",
  };

  return (
    <div>
      <section className="bg-gradient-to-b from-cyan-50 to-background pt-12 pb-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sea Glass Colour Guide
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Every piece of sea glass started as something else — a bottle, a
            jar, a window. The colour tells you what it was and how rare your
            find is.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* How sea glass forms */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            How Sea Glass Forms
          </h2>
          <p className="text-gray-600 mb-3">
            Sea glass begins as ordinary broken glass — bottles, jars, windows,
            and tableware — that ends up in the ocean. Over 20 to 50 years of
            tumbling in sand, salt water, and pebbles, the sharp edges are
            ground smooth and the surface develops a characteristic frosted
            patina.
          </p>
          <p className="text-gray-600">
            The best sea glass comes from beaches with strong wave action and
            pebble or shingle surfaces, which act like a natural rock tumbler.
            In the UK, many of the best beaches are near sites where glass was
            historically dumped — Victorian bottle tips, old glassworks, and
            harbours.
          </p>
        </div>

        {/* Glass types by rarity */}
        {Object.entries(grouped).map(([rarity, types]) => (
          <div key={rarity} className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{rarity}</h2>
            <p className="text-gray-500 mb-6">{rarityInfo[rarity]}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {types.map((glass) => (
                <div
                  key={glass.id}
                  className="bg-white rounded-xl border border-gray-200 p-5"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-full border-2 border-white shadow-lg flex-shrink-0"
                      style={{ backgroundColor: glass.hex_code }}
                    />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900">
                        {glass.colour}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {glass.description}
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        <span className="font-medium">Originally:</span>{" "}
                        {glass.source}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Tips */}
        <div className="bg-cyan-50 rounded-xl border border-cyan-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Tips for Finding Sea Glass
          </h2>
          <ul className="space-y-2 text-gray-600">
            <li>
              <strong>After storms</strong> is the best time — heavy seas churn
              up buried material.
            </li>
            <li>
              <strong>Check the strandline</strong> — the line of debris left by
              the highest tide is where glass concentrates.
            </li>
            <li>
              <strong>Pebble beaches</strong> are better than sandy beaches —
              they produce better-frosted glass.
            </li>
            <li>
              <strong>Low tide</strong> exposes more beach to search.
            </li>
            <li>
              <strong>Look for the frosted texture</strong> — genuine sea glass
              has a matte, frosted surface, not a shiny one.
            </li>
            <li>
              <strong>Wet glass looks different</strong> — colours are more
              vivid when wet. Let pieces dry to see their true frosted
              appearance.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
