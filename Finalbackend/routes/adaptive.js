const express = require("express");
const router = express.Router();

// Import the controller function that contains adaptive difficulty logic
const { getNextDifficulty } = require("../controllers/adaptiveController");

// ✅ Purpose: Handle quiz submission and adjust the next question's difficulty level based on user performance
// Route: POST /api/adaptive/submit-attempt
// Request Body Example: { userId: "123", category: "math", score: 8, total: 10 }
// Response Example: { nextDifficulty: "medium" }
router.post("/submit-attempt", getNextDifficulty);

// Export the router so it can be used in the main app
module.exports = router;
