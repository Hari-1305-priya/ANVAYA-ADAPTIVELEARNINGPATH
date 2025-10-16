// routes/report.js

const express = require('express');         // Import the Express framework
const router = express.Router();            // Create a new Express router instance

// 📦 Import controller functions that generate different types of reports
const {
  getEmotionalReportByStudentId,       // Returns emotion trends for a student
  getPerformanceStatsByStudentId,      // Returns average scores and time stats
  getGameQuizPerformanceByStudentId,   // Returns detailed game/quiz history
} = require('../controllers/reportController');

// ✅ Purpose: Get emotion analysis report for a student
// Route: GET /api/report/emotion/:studentId
// Response: Emotion trends like happy/sad/neutral count over time (for charts)
router.get('/emotion/:studentId', getEmotionalReportByStudentId);

// ✅ Purpose: Get performance stats (average score, time spent) for a student
// Route: GET /api/report/stats/:studentId
// Response: { avgScore: 85, avgTime: 10.2 } (used for dashboards/insights)
router.get('/stats/:studentId', getPerformanceStatsByStudentId);

// ✅ Purpose: Get recent game & quiz performance for the last 30 days
// Route: GET /api/report/performance/:studentId
// Response: Detailed records of scores, attempts, types, and time taken
router.get('/performance/:studentId', getGameQuizPerformanceByStudentId);

// Export the router so it can be included in the main Express app
module.exports = router;
