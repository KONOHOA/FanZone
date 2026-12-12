const db = require("../database/database");

// ======================================
// AWARD POINTS TO A USER
// ======================================

function awardPoints({ userId, points, reason, referenceId }) {

    if (
        !Number.isSafeInteger(userId) ||
        userId <= 0 ||
        !Number.isSafeInteger(points) ||
        points <= 0 ||
        typeof reason !== "string" ||
        !reason.trim() ||
        !Number.isSafeInteger(referenceId) ||
        referenceId <= 0
    ) {
        throw new Error("Invalid point transaction details.");
    }

    const result = db.prepare(`
        INSERT OR IGNORE INTO point_transactions (
            user_id,
            points,
            reason,
            reference_id
        )
        VALUES (?, ?, ?, ?)
    `).run(
        userId,
        points,
        reason.trim(),
        referenceId
    );

    return {
        success: true,
        awarded: result.changes === 1,
        message: result.changes === 1
            ? "Points awarded successfully!"
            : "Points were already awarded for this event."
    };
}


// ======================================
// GET A USER'S TOTAL POINTS
// ======================================

function getUserPoints(userId) {

    const result = db.prepare(`
        SELECT COALESCE(SUM(points), 0) AS total_points
        FROM point_transactions
        WHERE user_id = ?
    `).get(userId);

    return result.total_points;
}


// ======================================
// EXPORT FUNCTIONS
// ======================================

module.exports = {
    awardPoints,
    getUserPoints
};