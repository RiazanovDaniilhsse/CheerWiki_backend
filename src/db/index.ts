import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbPath = process.env.DB_PATH || "./data/cheerwiki.db";
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS elements (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    englishTitle TEXT NOT NULL,
    level INTEGER NOT NULL,
    category TEXT NOT NULL,
    descriptionFlyer TEXT NOT NULL,
    descriptionBase TEXT NOT NULL,
    safety TEXT NOT NULL,
    videoUrl TEXT,
    videos TEXT NOT NULL DEFAULT '[]',
    photos TEXT NOT NULL DEFAULT '[]',
    mainPhoto TEXT
  );
`);
try {
  db.exec(`ALTER TABLE elements ADD COLUMN videos TEXT NOT NULL DEFAULT '[]'`);
} catch {
  // колонка уже существует — игнорируем
}

export default db;
