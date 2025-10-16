// routes/recommendation.js

const express = require('express');         // Import the Express framework
const router = express.Router();            // Create a router object to define route handlers

// Import controller functions that handle saving and fetching recommendations
const {
  saveRecommendation,          // Function to save a recommendation for a user
  getRecommendationByUserId    // Function to get saved recommendation by user ID
} = require('../controllers/recommendationController');

// ✅ Purpose: Save a recommendation for a specific user
// Route: POST /api/recommendation/save
// Request Body Example: { user_id: "123", category: "visual", message: "Practice more image-based quizzes." }
// Called typically after a quiz is completed to give feedback or next steps
router.post('/save', saveRecommendation);

// ✅ Purpose: Fetch the saved recommendation for a specific user
// Route: GET /api/recommendation/:userId
// Example Request: GET /api/recommendation/123
// Response Example: { user_id: "123", category: "visual", message: "Practice more image-based quizzes." }
router.get('/:userId', getRecommendationByUserId);

// Export the router so it can be used in the main app (e.g., app.js)
module.exports = router;
