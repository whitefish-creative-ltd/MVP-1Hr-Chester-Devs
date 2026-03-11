import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SeaGlass UK — Find Sea Glass on UK Beaches",
  description:
    "Discover the best UK beaches for sea glass hunting. Browse 21 beaches with glass types, rarity info, accessibility details, and interactive maps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <footer className="border-t border-gray-200 mt-16 py-8 text-center text-sm text-gray-500">
          <div className="max-w-6xl mx-auto px-4">
            SeaGlass UK — Helping you find sea glass on UK beaches.
            <br />
            Map data &copy; OpenStreetMap contributors.
          </div>
        </footer>
      </body>
    </html>
  );
}
