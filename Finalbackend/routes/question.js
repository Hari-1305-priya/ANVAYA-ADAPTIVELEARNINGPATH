const express = require("express"); // Import the Express framework
const router = express.Router();    // Create a new router to define API routes

// Import controller functions that handle logic for fetching game and quiz questions
const { getGameQuestions, getQuizQuestions } = require("../controllers/questionController");

// ✅ Purpose: Fetch game-related questions from the database
// Route: GET /api/questions/game
// Optional Query: ?difficulty=easy (to filter by difficulty level)
// Example Request: /api/questions/game?difficulty=easy
router.get("/game", getGameQuestions);

// ✅ Purpose: Fetch standard quiz questions from the database
// Route: GET /api/questions/quiz
// Optional Query: ?difficulty=medium (to filter quiz questions)
// Example Request: /api/questions/quiz?difficulty=medium
router.get("/quiz", getQuizQuestions);

// Export the router so it can be used in the main Express app (e.g., app.js)
module.exports = router;
