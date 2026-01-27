// Database initialization - only works in environments that support native modules
// Vercel serverless functions don't support better-sqlite3, so we make it optional
let db: any = null;
let dbInitialized = false;

// Lazy initialization function to avoid build-time errors
function initDatabase() {
  if (dbInitialized) {
    return db; // Already tried to initialize
  }
  
  dbInitialized = true;

  // Only try to initialize database if we're not in a serverless environment
  if (process.env.VERCEL === "1" || typeof window !== "undefined") {
    return null;
  }

  try {
    // Use a function to dynamically load the module
    // This prevents static analysis from bundling better-sqlite3
    const loadDatabase = () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require("better-sqlite3");
      } catch {
        return null;
      }
    };

    const Database = loadDatabase();
    if (!Database) {
      return null;
    }
    
    const { join } = require("path");
    const { existsSync, mkdirSync } = require("fs");

    const dbPath = join(process.cwd(), "data", "news.db");
    const dbDir = join(process.cwd(), "data");

    // Ensure data directory exists
    if (!existsSync(dbDir)) {
      mkdirSync(dbDir, { recursive: true });
    }

    db = new Database(dbPath);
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

    return db;
  } catch (error) {
    // Database not available (e.g., in Vercel serverless environment)
    // Silently fail - this is expected in serverless environments
    return null;
  }
}

// Export getter function instead of direct db export
export function getDb() {
  return initDatabase();
}
