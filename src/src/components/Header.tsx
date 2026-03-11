import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500" />
          <span className="text-xl font-bold text-gray-900">
            SeaGlass <span className="text-cyan-600">UK</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-cyan-700 transition-colors"
          >
            Beaches
          </Link>
          <Link
            href="/guide"
            className="text-sm font-medium text-gray-600 hover:text-cyan-700 transition-colors"
          >
            Glass Guide
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-gray-600 hover:text-cyan-700 transition-colors"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
