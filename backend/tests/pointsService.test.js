const test = require("node:test");
const assert = require("node:assert/strict");
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const {
    createPointsService
} = require("../src/services/pointsService");

// Create an isolated in-memory database
function createTestContext() {
    const db = new Database(":memory:");

    db.pragma("foreign_keys = ON");

    const schemaPath = path.join(
        __dirname,
        "../src/database/schema.sql"
    );

    const schema = fs.readFileSync(schemaPath, "utf8");

    db.exec(schema);

    const pointsService = createPointsService(db);

    const userId = db.prepare(`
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

    return {
        db,
        pointsService,
        userId
    };
}


// TEST 1: Award points successfully

test("Points are awarded successfully", (t) => {
    const { db, pointsService, userId } = createTestContext();

    t.after(() => db.close());

    const result = pointsService.awardPoints({
        userId,
        points: 50,
        reason: "game_completion",
        referenceId: 1001
    });

    assert.equal(result.awarded, true);
    assert.equal(pointsService.getUserPoints(userId), 50);
});


// TEST 2: Prevent duplicate awards

test("The same event cannot award points twice", (t) => {
    const { db, pointsService, userId } = createTestContext();

    t.after(() => db.close());

    const transaction = {
        userId,
        points: 50,
        reason: "game_completion",
        referenceId: 1001
    };

    const first = pointsService.awardPoints(transaction);
    const second = pointsService.awardPoints(transaction);

    assert.equal(first.awarded, true);
    assert.equal(second.awarded, false);

    assert.equal(pointsService.getUserPoints(userId), 50);
});


// TEST 3: Different events accumulate points

test("Points from different events accumulate correctly", (t) => {
    const { db, pointsService, userId } = createTestContext();

    t.after(() => db.close());

    pointsService.awardPoints({
        userId,
        points: 50,
        reason: "game_completion",
        referenceId: 1001
    });

    pointsService.awardPoints({
        userId,
        points: 25,
        reason: "football_prediction",
        referenceId: 1002
    });

    assert.equal(pointsService.getUserPoints(userId), 75);
});


// TEST 4: Reject invalid transactions

test("Invalid point transactions are rejected", (t) => {
    const { db, pointsService, userId } = createTestContext();

    t.after(() => db.close());

    const invalidTransactions = [
        { userId: 0, points: 50, reason: "game", referenceId: 1 },
        { userId, points: 0, reason: "game", referenceId: 1 },
        { userId, points: -10, reason: "game", referenceId: 1 },
        { userId, points: 50, reason: "", referenceId: 1 },
        { userId, points: 50, reason: "game", referenceId: 0 }
    ];

    for (const transaction of invalidTransactions) {
        assert.throws(
            () => pointsService.awardPoints(transaction),
            /Invalid point transaction details/
        );
    }

    assert.equal(pointsService.getUserPoints(userId), 0);
});