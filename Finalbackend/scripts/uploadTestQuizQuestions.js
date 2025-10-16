const mongoose = require("mongoose"); // Import Mongoose to connect and work with MongoDB
const dotenv = require("dotenv"); // Load environment variables from .env file
const fs = require("fs"); // File System module to read JSON files
const path = require("path"); // Module to work with file paths
const QuizQuestion = require("../models/quizQuestion"); // Import the Mongoose model for quiz questions

dotenv.config(); // Initialize dotenv so process.env.MONGO_URI can be used

// Build the full path to the JSON file that contains quiz questions
const filePath = path.join(__dirname, "../utils/testQuizQuestions.json");

// Define the async function to upload quiz questions to MongoDB
async function uploadTestQuizQuestions() {
  try {
    await mongoose.connect(process.env.MONGO_URI); 
    // Connect to MongoDB using the URI from the .env file
    console.log("✅ Connected to MongoDB");

    const rawData = fs.readFileSync(filePath); 
    // Read the raw content of the JSON file as a string

    const parsed = JSON.parse(rawData); 
    // Parse the raw string into a JavaScript object (assumes structure like { questions: [ ... ] })

    const quizData = parsed.questions.map(q => ({
      // Map over each question to reshape it to fit the database schema
      question: q.question,          // Copy the question text
      options: q.options,            // Copy the options array
      answer: q.correctAnswer,       // Rename 'correctAnswer' to 'answer'
      difficulty: q.difficulty,      // Copy difficulty level
      operation: q.operation || "",  // Optional: include 'operation' or empty string
    }));

    const countBefore = await QuizQuestion.countDocuments(); 
    // Count the number of quiz questions before insertion

    await QuizQuestion.insertMany(quizData); 
    // Insert the transformed quiz questions into the MongoDB collection

    const countAfter = await QuizQuestion.countDocuments(); 
    // Count how many documents are in the collection after insertion

    console.log(`✅ Uploaded ${countAfter - countBefore} new quiz questions.`); 
    // Log how many new questions were added

    process.exit(); 
    // Exit the Node.js process successfully
  } catch (err) {
    console.error("❌ Error uploading test quiz questions:", err.message); 
    // Log any error that occurred during the process

    process.exit(1); 
    // Exit the process with error code 1 to indicate failure
  }
}

uploadTestQuizQuestions(); 
// Call the function to start the upload process
