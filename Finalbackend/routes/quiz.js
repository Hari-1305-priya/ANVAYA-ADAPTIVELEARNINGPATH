// routes/quiz.js

const express = require("express"); // Import the Express framework
const router = express.Router();    // Create an Express router object
const QuizQuestion = require("../models/quizQuestion"); // Import the Mongoose model for quiz questions

// ✅ Purpose: Fetch a random set of quiz questions based on difficulty
// Route: GET /api/quiz?difficulty=easy&count=5
// Query Parameters:
// - difficulty (required): filters questions by difficulty level
// - count (optional): number of random questions to return (default is 5)
router.get("/", async (req, res) => {
  const { difficulty, count } = req.query; // Get query params from the request

  try {
    // Use MongoDB aggregation:
    // 1. Match documents with the given difficulty
    // 2. Randomly sample 'count' number of documents (default: 5)
    const questions = await QuizQuestion.aggregate([
      { $match: { difficulty } },
      { $sample: { size: parseInt(count) || 5 } }
    ]);

    // Return the fetched questions as JSON
    res.json(questions);
  } catch (error) {
    // Handle errors (e.g., database failure) and send a 500 response
    res.status(500).json({ error: "Failed to fetch quiz questions" });
  }
});

// Export the router to be used in the main Express app
module.exports = router;
