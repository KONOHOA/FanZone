require("dotenv").config();
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing. Check your .env file.");
}
const express = require("express");
const authRoutes = require("./routes/auth");
require("./database/database");
const app = express();
app.use("/api/auth", authRoutes);
const PORT = 3000;

// Allow the server to receive JSON data
app.use(express.json());
app.use("/api/auth", authRoutes);
// Test endpoint
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "FanZone backend is running!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`FanZone server running at http://localhost:${PORT}`);
});
app.get("/api", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the FanZone API",
        modules: [
            "Football Centre",
            "Music Lounge",
            "Drift Arena"
        ]
    });
});
app.use(express.json());

app.use("/api/auth", authRoutes);