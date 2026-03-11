interface GlassSwatchProps {
  colour: string;
  hexCode: string;
  rarity: string;
  source?: string;
  size?: "sm" | "md" | "lg";
}

const rarityColours: Record<string, string> = {
  Common: "bg-green-100 text-green-800",
  Uncommon: "bg-yellow-100 text-yellow-800",
  Rare: "bg-orange-100 text-orange-800",
  "Extremely Rare": "bg-red-100 text-red-800",
};

export default function GlassSwatch({
  colour,
  hexCode,
  rarity,
  source,
  size = "md",
}: GlassSwatchProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div className="flex items-start gap-3">
      <div
        className={`${sizes[size]} rounded-full border-2 border-white shadow-md flex-shrink-0`}
        style={{ backgroundColor: hexCode }}
      />
      <div className="min-w-0">
        <p className="font-medium text-gray-900">{colour}</p>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${rarityColours[rarity] || "bg-gray-100 text-gray-800"}`}
        >
          {rarity}
        </span>
        {source && (
          <p className="text-sm text-gray-500 mt-1">{source}</p>
        )}
      </div>
    </div>
  );
}
