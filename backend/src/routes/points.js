const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { getUserPoints } = require("../services/pointsService");

const router = express.Router();

// GET LOGGED-IN USER'S POINTS
router.get("/me", authMiddleware, (req, res) => {
    try {
        const totalPoints = getUserPoints(req.user.userId);

        return res.status(200).json({
            success: true,
            message: "Points retrieved successfully!",
            totalPoints
        });

    } catch (error) {
        console.error("Points retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve your points."
        });
    }
});

module.exports = router;