-- Schema for Blind100 D1 Database

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Problem progress table
CREATE TABLE IF NOT EXISTS progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  problem_id INTEGER NOT NULL,
  solved INTEGER DEFAULT 0,
  solved_at TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE(user_id, problem_id)
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_progress_user ON progress(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_solved ON progress(solved);
