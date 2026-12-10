const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "fanzone.db");

const db = new Database(dbPath);

db.pragma("foreign_keys = ON");

// 1. Create the users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        username TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

console.log("Users table created successfully!");

// 2. Verify that the users table exists
const usersTable = db.prepare(`
    SELECT name
    FROM sqlite_master
    WHERE type = 'table' AND name = ?
`).get("users");

console.log(
    usersTable
        ? "Verified: users table exists!"
        : "Users table not found!"
);

console.log("FanZone database connected successfully!");

module.exports = db;