# SeaGlass UK

A guide to finding sea glass on beaches across the United Kingdom. Browse 21 beaches across England, Scotland, Wales, and Northern Ireland — with sea glass types, rarity info, accessibility details, and interactive maps.

**Built live during a talk at [Chester Devs](https://chesterdevs.com) — "From Idea to MVP in 1 Hour… maybe…"**

## What is this?

SeaGlass UK helps casual beach-goers and families find the best beaches for sea glass hunting. Pick a beach, see what colours of glass you might find, check the accessibility info, and plan your trip — in under 30 seconds.

## Features

- **21 UK beaches** with sea glass data, descriptions, and historical context
- **19 sea glass colours** with rarity levels (Common → Extremely Rare) and origins
- **Interactive maps** powered by Leaflet + OpenStreetMap
- **Accessibility info** for every beach — parking, wheelchair access, path difficulty, facilities, dog-friendliness, and public transport
- **Sea glass colour guide** explaining what each colour is, where it came from, and how rare it is

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [SQLite](https://www.sqlite.org/) via better-sqlite3
- [Leaflet](https://leafletjs.com/) + [OpenStreetMap](https://www.openstreetmap.org/)

## Getting started

```bash
# Install dependencies
npm install

# Seed the database
npx tsx src/lib/seed.ts

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Home — map + beach listings
│   ├── beach/[slug]/page.tsx # Individual beach pages
│   ├── guide/page.tsx        # Sea glass colour guide
│   └── about/page.tsx        # About page
├── components/
│   ├── Map.tsx               # Leaflet map component
│   ├── MapWrapper.tsx        # Client-side wrapper for map
│   ├── BeachCard.tsx         # Beach listing card
│   ├── GlassSwatch.tsx       # Glass colour display
│   └── Header.tsx            # Site navigation
└── lib/
    ├── db.ts                 # Database queries
    └── seed.ts               # Seed script with all beach + glass data
```

## About Chester Devs

[Chester Devs](https://chester.dev/) is a tech meetup based in Chester, UK. This project was built from scratch during a live talk demonstrating how to go from idea to working MVP using AI-assisted development.

## License

[MIT](LICENSE) — use it however you like.
