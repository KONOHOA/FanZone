const express = require("express");
const db = require("../database/database");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ======================================
// GET LOGGED-IN USER PROFILE
// ======================================

router.get("/me", authMiddleware, (req, res) => {
    try {
        const user = db.prepare(`
            SELECT id, full_name, username, email, created_at
            FROM users
            WHERE id = ?
        `).get(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile retrieved successfully!",
            user
        });

    } catch (error) {
        console.error("Profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong while retrieving your profile."
        });
    }
});


// ======================================
// UPDATE LOGGED-IN USER PROFILE
// ======================================

router.put("/me", authMiddleware, (req, res) => {
    try {
        const { full_name, username } = req.body || {};

        const hasFullName = Object.prototype.hasOwnProperty.call(
            req.body || {},
            "full_name"
        );

        const hasUsername = Object.prototype.hasOwnProperty.call(
            req.body || {},
            "username"
        );

        if (!hasFullName && !hasUsername) {
            return res.status(400).json({
                success: false,
                message: "Provide a full name or username to update."
            });
        }

        if (
            (hasFullName &&
                (typeof full_name !== "string" || !full_name.trim())) ||
            (hasUsername &&
                (typeof username !== "string" || !username.trim()))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid profile details."
            });
        }

        const existingUser = db.prepare(`
            SELECT id, full_name, username, email
            FROM users
            WHERE id = ?
        `).get(req.user.userId);

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const updatedFullName = hasFullName
            ? full_name.trim()
            : existingUser.full_name;

        const updatedUsername = hasUsername
            ? username.trim()
            : existingUser.username;

        db.prepare(`
            UPDATE users
            SET full_name = ?, username = ?
            WHERE id = ?
        `).run(
            updatedFullName,
            updatedUsername,
            req.user.userId
        );

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            user: {
                id: existingUser.id,
                full_name: updatedFullName,
                username: updatedUsername,
                email: existingUser.email
            }
        });

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                success: false,
                message: "That username is already taken."
            });
        }

        console.error("Profile update error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong while updating your profile."
        });
    }
});

module.exports = router;