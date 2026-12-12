const test = require("node:test");
const assert = require("node:assert/strict");
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

// Create a temporary in-memory database
function createTestDatabase() {
    const db = new Database(":memory:");

    db.pragma("foreign_keys = ON");

    const schemaPath = path.join(
        __dirname,
        "../src/database/schema.sql"
    );

    const schema = fs.readFileSync(schemaPath, "utf8");

    db.exec(schema);

    return db;
}

// Create a test user
function createUser(db) {
    return db.prepare(`
        INSERT INTO users (
            full_name,
            username,
            email,
            password_hash
        )
        VALUES (?, ?, ?, ?)
    `).run(
        "Test User",
        "testuser",
        "test@example.com",
        "test_hash"
    ).lastInsertRowid;
}

// ======================================
// TEST 1: DATABASE TABLES
// ======================================

test("All nine FanZone database tables exist", (t) => {
    const db = createTestDatabase();
    t.after(() => db.close());

    const tables = db.prepare(`
        SELECT name
        FROM sqlite_master
        WHERE type = 'table'
        AND name NOT LIKE 'sqlite_%'
        ORDER BY name
    `).all().map(row => row.name);

    assert.equal(tables.length, 9);

    console.log("All nine database tables verified!");
});


// ======================================
// TEST 2: PREDICTION UNIQUENESS
// ======================================

test("A user cannot predict the same match twice", (t) => {
    const db = createTestDatabase();
    t.after(() => db.close());

    const userId = createUser(db);

    const matchId = db.prepare(`
        INSERT INTO matches (
            home_team,
            away_team,
            kickoff_at
        )
        VALUES (?, ?, ?)
    `).run(
        "Arsenal",
        "Chelsea",
        "2026-12-20 15:00:00"
    ).lastInsertRowid;

    const insertPrediction = db.prepare(`
        INSERT INTO predictions (
            user_id,
            match_id,
            predicted_home_score,
            predicted_away_score
        )
        VALUES (?, ?, ?, ?)
    `);

    insertPrediction.run(userId, matchId, 2, 1);

    assert.throws(() => {
        insertPrediction.run(userId, matchId, 3, 1);
    }, /UNIQUE constraint failed/);

    console.log("Duplicate predictions correctly rejected!");
});


// ======================================
// TEST 3: PLAYLIST RELATIONSHIPS
// ======================================

test("Playlists can correctly connect to music tracks", (t) => {
    const db = createTestDatabase();
    t.after(() => db.close());

    const userId = createUser(db);

    const playlistId = db.prepare(`
        INSERT INTO playlists (user_id, name)
        VALUES (?, ?)
    `).run(userId, "My Favourite Songs").lastInsertRowid;

    const trackId = db.prepare(`
        INSERT INTO tracks (
            title,
            artist,
            audio_path,
            genre,
            license
        )
        VALUES (?, ?, ?, ?, ?)
    `).run(
        "Test Song",
        "Test Artist",
        "/audio/test-song.mp3",
        "Afrobeats",
        "Royalty-free"
    ).lastInsertRowid;

    db.prepare(`
        INSERT INTO playlist_tracks (
            playlist_id,
            track_id,
            position
        )
        VALUES (?, ?, ?)
    `).run(playlistId, trackId, 1);

    const result = db.prepare(`
        SELECT
            tracks.title,
            tracks.artist,
            playlist_tracks.position
        FROM playlist_tracks
        JOIN tracks
        ON playlist_tracks.track_id = tracks.id
        WHERE playlist_tracks.playlist_id = ?
    `).all(playlistId);

    assert.equal(result.length, 1);
    assert.equal(result[0].title, "Test Song");
    assert.equal(result[0].position, 1);

    console.log("Playlist and track relationship verified!");
});


// ======================================
// TEST 4: GAME SCORE VALIDATION
// ======================================

test("Game sessions reject invalid scores and durations", (t) => {
    const db = createTestDatabase();
    t.after(() => db.close());

    const userId = createUser(db);

    const insertSession = db.prepare(`
        INSERT INTO game_sessions (
            user_id,
            score,
            duration_seconds
        )
        VALUES (?, ?, ?)
    `);

    assert.throws(() => {
        insertSession.run(userId, -10, 60);
    }, /CHECK constraint failed/);

    assert.throws(() => {
        insertSession.run(userId, 100, 0);
    }, /CHECK constraint failed/);

    console.log("Invalid game scores and durations rejected!");
});


// ======================================
// TEST 5: POINT TRANSACTION PROTECTION
// ======================================

test("The same event cannot award points twice", (t) => {
    const db = createTestDatabase();
    t.after(() => db.close());

    const userId = createUser(db);

    const insertPoints = db.prepare(`
        INSERT INTO point_transactions (
            user_id,
            points,
            reason,
            reference_id
        )
        VALUES (?, ?, ?, ?)
    `);

    insertPoints.run(userId, 50, "match_prediction", 1001);

    assert.throws(() => {
        insertPoints.run(userId, 50, "match_prediction", 1001);
    }, /UNIQUE constraint failed/);

    console.log("Duplicate point awards correctly rejected!");
});


// ======================================
// TEST 6: FOREIGN KEY PROTECTION
// ======================================

test("Records cannot reference nonexistent users", (t) => {
    const db = createTestDatabase();
    t.after(() => db.close());

    assert.throws(() => {
        db.prepare(`
            INSERT INTO playlists (user_id, name)
            VALUES (?, ?)
        `).run(99999, "Invalid Playlist");
    }, /FOREIGN KEY constraint failed/);

    console.log("Foreign key protection verified!");
});