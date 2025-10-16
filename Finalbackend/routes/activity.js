// /routes/activity.js

const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

// ✅ Purpose: Allow therapist or admin to set the activity status (enabled/disabled) for a specific student
// Route: POST /api/activity/set-status
// Request Body: { user_id, activityKey, status (boolean) }
// Example: { "user_id": "abc123", "activityKey": "math_game", "status": true }
router.post('/set-status', activityController.setActivityStatus);

// ✅ Purpose: Get a list of activity IDs that are enabled for a particular student
// Route: GET /api/activity/status/:userId
// URL Parameter: userId (ID of the student)
// Response Example: { enabled: [1, 4] } ➜ these are the activity IDs that are allowed
router.get('/status/:userId', activityController.getActivityStatus);

// Export the router to be used in the main app
module.exports = router;
