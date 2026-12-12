PRAGMA foreign_keys = ON;

-- =========================================
-- USERS
-- =========================================

CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name     TEXT NOT NULL,
    username      TEXT NOT NULL UNIQUE,
    email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    is_admin      INTEGER NOT NULL DEFAULT 0
                  CHECK (is_admin IN (0, 1)),
    created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);


-- =========================================
-- FOOTBALL CENTRE
-- =========================================

CREATE TABLE IF NOT EXISTS matches (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    home_team  TEXT NOT NULL,
    away_team  TEXT NOT NULL,
    kickoff_at TEXT NOT NULL,
    status     TEXT NOT NULL DEFAULT 'scheduled'
               CHECK (
                   status IN ('scheduled', 'finished', 'cancelled')
               ),
    home_score INTEGER,
    away_score INTEGER
);

CREATE TABLE IF NOT EXISTS predictions (
    id                   INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id              INTEGER NOT NULL
                         REFERENCES users(id) ON DELETE CASCADE,
    match_id             INTEGER NOT NULL
                         REFERENCES matches(id) ON DELETE CASCADE,
    predicted_home_score INTEGER NOT NULL
                         CHECK (predicted_home_score >= 0),
    predicted_away_score INTEGER NOT NULL
                         CHECK (predicted_away_score >= 0),
    created_at           TEXT NOT NULL DEFAULT (datetime('now')),

    UNIQUE (user_id, match_id)
);

CREATE TABLE IF NOT EXISTS comments (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL
               REFERENCES users(id) ON DELETE CASCADE,
    match_id   INTEGER NOT NULL
               REFERENCES matches(id) ON DELETE CASCADE,
    body       TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);


-- =========================================
-- MUSIC LOUNGE
-- =========================================

CREATE TABLE IF NOT EXISTS tracks (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT NOT NULL,
    artist     TEXT NOT NULL,
    audio_path TEXT NOT NULL,
    genre      TEXT,
    license    TEXT
);

CREATE TABLE IF NOT EXISTS playlists (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL
               REFERENCES users(id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS playlist_tracks (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    playlist_id INTEGER NOT NULL
                REFERENCES playlists(id) ON DELETE CASCADE,
    track_id    INTEGER NOT NULL
                REFERENCES tracks(id) ON DELETE CASCADE,
    position    INTEGER NOT NULL,

    UNIQUE (playlist_id, track_id)
);


-- =========================================
-- DRIFT ARENA
-- =========================================

CREATE TABLE IF NOT EXISTS game_sessions (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id          INTEGER NOT NULL
                     REFERENCES users(id) ON DELETE CASCADE,
    score            INTEGER NOT NULL CHECK (score >= 0),
    duration_seconds INTEGER NOT NULL
                     CHECK (duration_seconds > 0),
    created_at       TEXT NOT NULL DEFAULT (datetime('now'))
);


-- =========================================
-- SHARED POINTS AND REWARDS
-- =========================================

CREATE TABLE IF NOT EXISTS point_transactions (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id      INTEGER NOT NULL
                 REFERENCES users(id) ON DELETE CASCADE,
    points       INTEGER NOT NULL,
    reason       TEXT NOT NULL,
    reference_id INTEGER NOT NULL,
    created_at   TEXT NOT NULL DEFAULT (datetime('now')),

    UNIQUE (user_id, reason, reference_id)
);


-- =========================================
-- INDEXES
-- =========================================

CREATE INDEX IF NOT EXISTS idx_predictions_match
ON predictions(match_id);

CREATE INDEX IF NOT EXISTS idx_predictions_user
ON predictions(user_id);

CREATE INDEX IF NOT EXISTS idx_comments_match
ON comments(match_id);

CREATE INDEX IF NOT EXISTS idx_playlists_user
ON playlists(user_id);

CREATE INDEX IF NOT EXISTS idx_playlist_tracks_position
ON playlist_tracks(playlist_id, position);

CREATE INDEX IF NOT EXISTS idx_game_sessions_score
ON game_sessions(score DESC);

CREATE INDEX IF NOT EXISTS idx_point_transactions_user
ON point_transactions(user_id);