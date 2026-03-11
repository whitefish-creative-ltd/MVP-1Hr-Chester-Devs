import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "seaglass.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
  }
  return db;
}

export interface Beach {
  id: number;
  name: string;
  slug: string;
  location: string;
  region: string;
  latitude: number;
  longitude: number;
  description: string;
  history: string;
  parking: string;
  wheelchair: string;
  path_difficulty: string;
  facilities: string;
  family_friendly: number;
  dogs: string;
  public_transport: string;
}

export interface GlassType {
  id: number;
  colour: string;
  hex_code: string;
  rarity: string;
  description: string;
  source: string;
}

export interface BeachGlassType {
  beach_id: number;
  glass_type_id: number;
  notes: string;
  likelihood: string;
  colour: string;
  hex_code: string;
  rarity: string;
  source: string;
}

export function getAllBeaches(): Beach[] {
  const db = getDb();
  return db.prepare("SELECT * FROM beaches ORDER BY region, name").all() as Beach[];
}

export function getBeachBySlug(slug: string): Beach | undefined {
  const db = getDb();
  return db.prepare("SELECT * FROM beaches WHERE slug = ?").get(slug) as Beach | undefined;
}

export function getGlassTypesForBeach(beachId: number): BeachGlassType[] {
  const db = getDb();
  return db
    .prepare(
      `SELECT bgt.*, gt.colour, gt.hex_code, gt.rarity, gt.source, gt.description as type_description
       FROM beach_glass_types bgt
       JOIN glass_types gt ON gt.id = bgt.glass_type_id
       WHERE bgt.beach_id = ?
       ORDER BY
         CASE gt.rarity
           WHEN 'Common' THEN 1
           WHEN 'Uncommon' THEN 2
           WHEN 'Rare' THEN 3
           WHEN 'Extremely Rare' THEN 4
         END`
    )
    .all(beachId) as BeachGlassType[];
}

export function getAllGlassTypes(): GlassType[] {
  const db = getDb();
  return db
    .prepare(
      `SELECT * FROM glass_types
       ORDER BY
         CASE rarity
           WHEN 'Common' THEN 1
           WHEN 'Uncommon' THEN 2
           WHEN 'Rare' THEN 3
           WHEN 'Extremely Rare' THEN 4
         END, colour`
    )
    .all() as GlassType[];
}

export function getBeachesForRegion(region: string): Beach[] {
  const db = getDb();
  return db.prepare("SELECT * FROM beaches WHERE region = ? ORDER BY name").all(region) as Beach[];
}

export function getRegions(): string[] {
  const db = getDb();
  const rows = db.prepare("SELECT DISTINCT region FROM beaches ORDER BY region").all() as { region: string }[];
  return rows.map((r) => r.region);
}
