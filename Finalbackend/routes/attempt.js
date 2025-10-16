const express = require('express');
const router = express.Router();

// Import the Mongoose model for storing quiz attempts
const Attempt = require('../models/attemptModel'); // (Adjust the path if needed)

// Define a list of valid emotions allowed in the database (as per your schema)
const validEmotions = ['happy', 'sad', 'neutral', 'angry', 'surprised', 'disgusted', 'fearful'];

// ✅ Purpose: Handle POST request to save a user's quiz attempt
// Route: POST /api/attempts
// Request Body: { user_id, is_correct, response_time, emotion, difficulty }
// Response: { message: 'Attempt saved successfully' } or error
router.post('/', async (req, res) => {
  try {
    // Extract values from the request body
    let { user_id, is_correct, response_time, emotion, difficulty } = req.body;

    // 🧠 Purpose: Ensure emotion is valid. If not, set it to "neutral"
    if (!validEmotions.includes(emotion)) {
      console.warn(`⚠️ Invalid emotion "${emotion}" received, defaulting to "neutral".`);
      emotion = 'neutral';
    }

    // Create a new attempt document using the Mongoose model
    const attempt = new Attempt({
      user_id,        // ID of the student/user
      is_correct,     // Boolean indicating if the answer was correct
      response_time,  // Time taken to answer
      emotion,        // Detected or reported emotion
      difficulty      // Difficulty level of the question
    });

    // Save the attempt to the database
    await attempt.save();

    // Send a success response
    res.status(201).json({ message: 'Attempt saved successfully' });
  } catch (error) {
    // Log and return error if saving fails
    console.error('Error saving attempt:', error);
    res.status(500).json({ error: 'Failed to save attempt' });
  }
});

// Export the router to be used in main Express app
module.exports = router;
