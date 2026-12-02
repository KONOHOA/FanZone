# FanZone — Database design

Draw the ERD as a team and put the diagram in this folder. The SQL below is a starting point for `backend/src/database/schema.sql` (SQLite).

## Relationships
- users 1—N predictions, playlists, game_sessions, point_transactions, comments
- matches 1—N predictions, comments
- playlists N—M tracks (through playlist_tracks)

## Schema
```sql
PRAGMA foreign_keys = ON;

CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT NOT NULL UNIQUE,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  is_admin      INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE matches (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  home_team  TEXT NOT NULL,
  away_team  TEXT NOT NULL,
  kickoff_at TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'scheduled'
             CHECK (status IN ('scheduled','finished','cancelled')),
  home_score INTEGER,
  away_score INTEGER
);

CREATE TABLE predictions (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id              INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_id             INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  predicted_home_score INTEGER NOT NULL CHECK (predicted_home_score >= 0),
  predicted_away_score INTEGER NOT NULL CHECK (predicted_away_score >= 0),
  created_at           TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, match_id)
);

CREATE TABLE comments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_id   INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE tracks (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT NOT NULL,
  artist     TEXT NOT NULL,
  audio_path TEXT NOT NULL,
  genre      TEXT,
  license    TEXT
);

CREATE TABLE playlists (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE playlist_tracks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  playlist_id INTEGER NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
  track_id    INTEGER NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL,
  UNIQUE (playlist_id, track_id)
);

CREATE TABLE game_sessions (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id          INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score            INTEGER NOT NULL CHECK (score >= 0),
  duration_seconds INTEGER NOT NULL CHECK (duration_seconds > 0),
  created_at       TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE point_transactions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  points       INTEGER NOT NULL,
  reason       TEXT NOT NULL,
  reference_id INTEGER NOT NULL,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, reason, reference_id)   -- the same event cannot award points twice
);

CREATE INDEX idx_predictions_match ON predictions(match_id);
CREATE INDEX idx_game_sessions_score ON game_sessions(score DESC);
```

The session store used by `express-session` creates its own table; it is not part of this schema.

## Points
Each award is a row in `point_transactions`. A user's total is `SUM(points)`. The overall leaderboard is a `GROUP BY user_id` over that table joined to `users`.

## Practice queries
1. A user's predictions with match details (`JOIN`).
2. Tracks in a playlist, ordered by `position`.
3. Top 10 game scores with usernames.
4. Total points per user, descending.
