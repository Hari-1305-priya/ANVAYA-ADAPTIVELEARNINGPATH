const express = require('express'); // Import the Express framework
const router = express.Router();    // Create a new router object for defining routes

// Import the 'login' controller function which handles user authentication
const { login } = require('../controllers/authController');

// ✅ Purpose: Handle user login requests
// Route: POST /api/auth/login
// Request Body Example: { email: "user@example.com", password: "123456" }
// Response: Token or error message depending on credentials
router.post('/login', login);

// Export this router so it can be used in the main app (e.g., app.js)
module.exports = router;
