const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Database location
const dbPath = path.join(__dirname, "fanzone.db");

// Create database connection
const db = new Database(dbPath);

// Enable foreign key enforcement
db.pragma("foreign_keys = ON");

try {
    // Read the SQL schema
    const schemaPath = path.join(__dirname, "schema.sql");

    const schema = fs.readFileSync(schemaPath, "utf8");

    // Create all required tables and indexes
    db.exec(schema);

    // Check whether the existing users table has is_admin
    const userColumns = db.pragma("table_info(users)");

    const hasAdminColumn = userColumns.some(
        column => column.name === "is_admin"
    );

    // Safely add is_admin to an existing users table
    if (!hasAdminColumn) {
        db.exec(`
            ALTER TABLE users
            ADD COLUMN is_admin INTEGER NOT NULL DEFAULT 0
            CHECK (is_admin IN (0, 1))
        `);

        console.log("Database migration: is_admin column added!");
    }

    // Verify users table
    const usersTable = db.prepare(`
        SELECT name
        FROM sqlite_master
        WHERE type = 'table' AND name = ?
    `).get("users");

    if (!usersTable) {
        throw new Error("Users table could not be created.");
    }

    console.log("Users table verified!");

    // List available tables
    const tables = db.prepare(`
        SELECT name
        FROM sqlite_master
        WHERE type = 'table'
        AND name NOT LIKE 'sqlite_%'
        ORDER BY name
    `).all();

    console.log("FanZone database tables:");

    tables.forEach(table => {
        console.log(`- ${table.name}`);
    });

    console.log("FanZone database connected successfully!");

} catch (error) {
    console.error("Database initialization failed:", error);
    db.close();
    throw error;
}

module.exports = db;