require("dotenv").config();

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing. Check your .env file.");
}

const express = require("express");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const pointsRoutes = require("./routes/points");
const leaderboardRoutes = require("./routes/leaderboard");

require("./database/database");

const app = express();
const PORT = 3000;

// Parse incoming request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/points", pointsRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "FanZone backend is running!"
    });
});

// API welcome route
app.get("/api", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the FanZone API",
        modules: [
            "Football Centre",
            "Music Lounge",
            "Drift Arena",
            "Points and Leaderboard"
        ]
    });
});

// Error handler
app.use((error, req, res, next) => {
    console.error("Server error:", error.message);

    res.status(error.status || 500).json({
        success: false,
        message: error.status === 400
            ? "Invalid JSON request body."
            : "Internal server error."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`FanZone server running at http://localhost:${PORT}`);
});