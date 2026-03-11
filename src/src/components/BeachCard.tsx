import Link from "next/link";
import type { Beach } from "@/lib/db";

interface BeachCardProps {
  beach: Beach;
  glassCount?: number;
  topGlass?: { colour: string; hex_code: string; rarity: string }[];
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const colours: Record<string, string> = {
    Easy: "bg-green-100 text-green-800",
    Moderate: "bg-yellow-100 text-yellow-800",
    Difficult: "bg-red-100 text-red-800",
  };

  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colours[difficulty] || "bg-gray-100 text-gray-800"}`}>
      {difficulty}
    </span>
  );
}

export default function BeachCard({ beach, topGlass }: BeachCardProps) {
  return (
    <Link href={`/beach/${beach.slug}`} className="block group">
      <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-cyan-300 transition-all duration-200">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-cyan-700 transition-colors">
            {beach.name}
          </h3>
          <DifficultyBadge difficulty={beach.path_difficulty} />
        </div>

        <p className="text-sm text-gray-500 mb-3">{beach.location} · {beach.region}</p>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{beach.description}</p>

        <div className="flex items-center gap-3 mb-3">
          {beach.family_friendly ? (
            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">Family Friendly</span>
          ) : null}
          {beach.wheelchair && !beach.wheelchair.toLowerCase().includes("not") ? (
            <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">Accessible</span>
          ) : null}
        </div>

        {topGlass && topGlass.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-gray-400 mr-1">Glass found:</span>
            {topGlass.slice(0, 6).map((g) => (
              <span
                key={g.colour}
                className="w-5 h-5 rounded-full border border-gray-200 flex-shrink-0"
                style={{ backgroundColor: g.hex_code }}
                title={`${g.colour} (${g.rarity})`}
              />
            ))}
            {topGlass.length > 6 && (
              <span className="text-xs text-gray-400">+{topGlass.length - 6}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
