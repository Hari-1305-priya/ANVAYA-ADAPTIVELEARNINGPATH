const express = require("express");          // Import the Express framework
const router = express.Router();             // Create an Express router object

// Import controller functions for handling student-related logic
const {
  registerStudent,          // Handles student self-registration
  loginStudent,             // Handles student login
  getStudentById,           // Gets a specific student profile by their ID
  addStudentByTherapist,    // Allows a therapist to add a new student
  getStudentsByTherapist,   // Fetch all students under a specific therapist
  deleteStudent             // Delete a student by ID
} = require("../controllers/studentController");

// ✅ Purpose: Public route for new students to register themselves
// Route: POST /api/student/register
// Request Body: { name, email, password, age, etc. }
router.post("/register", registerStudent);

// ✅ Purpose: Student login endpoint
// Route: POST /api/student/login
// Request Body: { email, password }
router.post("/login", loginStudent);

// ✅ Purpose: Get a specific student's profile by ID
// Route: GET /api/student/:id
// Used to display student details or dashboard info
router.get("/:id", getStudentById);

// ✅ Purpose: Allow a therapist to add a student manually
// Route: POST /api/student/add
// Request Body: { name, age, therapistId, etc. }
// Used by therapists to manage their assigned students
router.post("/add", addStudentByTherapist);

// ✅ Purpose: Get all students under a specific therapist
// Route: GET /api/student/therapist/:therapistId
// Used to show a therapist's list of assigned students
router.get("/therapist/:therapistId", getStudentsByTherapist);

// ✅ Purpose: Delete a student by their ID (used by therapist or admin)
// Route: DELETE /api/student/:id
// Used when a therapist wants to remove a student from the system
router.delete("/:id", deleteStudent);

// Export the router so it can be used in the main Express app
module.exports = router;
