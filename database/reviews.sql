CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  cafe_id TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 5,
  comment TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
