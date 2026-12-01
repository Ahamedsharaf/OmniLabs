CREATE TABLE IF NOT EXISTS cms_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  draft TEXT NOT NULL DEFAULT '{"version":1,"pages":{},"entries":[]}',
  published TEXT,
  revision INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT,
  published_at TEXT,
  published_revision INTEGER
);
INSERT OR IGNORE INTO cms_state (id) VALUES (1);

CREATE TABLE IF NOT EXISTS cms_revision (
  id INTEGER PRIMARY KEY,
  snapshot TEXT NOT NULL,
  created_at TEXT NOT NULL,
  label TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cms_owner (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  email TEXT NOT NULL,
  salt TEXT NOT NULL,
  hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cms_session (
  token_hash TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cms_session_expiry ON cms_session (expires_at);

CREATE TABLE IF NOT EXISTS cms_attempt (
  bucket TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS cms_attempt_expiry ON cms_attempt (expires_at);

CREATE TABLE IF NOT EXISTS cms_media (
  id TEXT PRIMARY KEY,
  record TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS cms_media_created_at ON cms_media (created_at DESC, id);
