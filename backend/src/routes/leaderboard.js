const express = require("express");
const db = require("../database/database");

const router = express.Router();

// GET FANZONE LEADERBOARD
router.get("/", (req, res) => {
    try {
        const limit = req.query.limit === undefined
            ? 10
            : Number(req.query.limit);

        if (
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 50
        ) {
            return res.status(400).json({
                success: false,
                message: "Leaderboard limit must be between 1 and 50."
            });
        }

        const users = db.prepare(`
            SELECT
                users.id,
                users.username,
                COALESCE(SUM(point_transactions.points), 0)
                    AS total_points
            FROM users
            LEFT JOIN point_transactions
                ON users.id = point_transactions.user_id
            GROUP BY users.id, users.username
            ORDER BY
                total_points DESC,
                users.username COLLATE NOCASE ASC
            LIMIT ?
        `).all(limit);

        const leaderboard = users.map((user, index) => ({
            rank: index + 1,
            ...user
        }));

        return res.status(200).json({
            success: true,
            message: "Leaderboard retrieved successfully!",
            leaderboard
        });

    } catch (error) {
        console.error("Leaderboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve leaderboard."
        });
    }
});

module.exports = router;