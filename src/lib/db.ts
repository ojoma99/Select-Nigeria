import Database from "better-sqlite3";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";

const dbPath = join(process.cwd(), "data", "news.db");
const dbDir = join(process.cwd(), "data");

// Ensure data directory exists
if (!existsSync(dbDir)) {
  mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS news_articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    source TEXT NOT NULL,
    source_url TEXT,
    published_at TEXT NOT NULL,
    description TEXT,
    content TEXT,
    investor_insight TEXT,
    sentiment TEXT CHECK(sentiment IN ('Positive', 'Neutral', 'Negative')),
    category TEXT,
    image_url TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_published_at ON news_articles(published_at DESC);
  CREATE INDEX IF NOT EXISTS idx_sentiment ON news_articles(sentiment);
  CREATE INDEX IF NOT EXISTS idx_category ON news_articles(category);
  CREATE INDEX IF NOT EXISTS idx_created_at ON news_articles(created_at DESC);
`);

export { db };
