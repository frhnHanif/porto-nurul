-- Schema Neon Postgres (Free Tier) — Portofolio Modular Nurul Hidayah

CREATE TABLE IF NOT EXISTS portfolio_content (
  id TEXT PRIMARY KEY DEFAULT 'main',
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_assets (
  id SERIAL PRIMARY KEY,
  url TEXT NOT NULL,
  blob_pathname TEXT,
  filename VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100),
  size_bytes INTEGER,
  category VARCHAR(64) DEFAULT 'general',
  alt_en TEXT DEFAULT '',
  alt_id TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  language VARCHAR(8) DEFAULT 'en',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS portfolio_stats (
  key VARCHAR(64) PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO portfolio_stats (key, count)
VALUES ('appreciations', 0)
ON CONFLICT (key) DO NOTHING;
