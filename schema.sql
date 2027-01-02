CREATE TABLE IF NOT EXISTS celebrations (
  id TEXT PRIMARY KEY,
  occasion TEXT NOT NULL,
  gender TEXT NOT NULL,
  theme_id TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  recipient_name TEXT NOT NULL,
  message TEXT NOT NULL,
  music_choice TEXT NOT NULL,
  photos_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_celebrations_expires_at
  ON celebrations (expires_at);
