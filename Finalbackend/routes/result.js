const express = require('express');         // Import the Express framework
const router = express.Router();            // Create a router instance to define API routes

const resultController = require('../controllers/resultController'); // Import controller functions for handling results

// ✅ Purpose: Save the result of a quiz attempt
// Route: POST /api/result/quiz
// Request Body Example: { user_id, score, time_taken, category, date }
// This is used after a student finishes a quiz to store their result
router.post('/quiz', resultController.saveQuizResult);

// ✅ Purpose: Save the result of a game attempt
// Route: POST /api/result/game
// Request Body Example: { user_id, score, level, gameType, date }
// This is used after a student finishes a game to store their result
router.post('/game', resultController.saveGameResult);

// Export the router so it can be used in the main Express app
module.exports = router;
