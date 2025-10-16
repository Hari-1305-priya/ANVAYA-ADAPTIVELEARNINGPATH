const fs = require("fs"); // To read files from the file system
const mongoose = require("mongoose"); // To connect and interact with MongoDB
const GameQuestion = require("../models/gameQuestion"); // Mongoose model for game questions
require("dotenv").config(); // To load environment variables from a .env file

// Function to scramble a given word
const scrambleWord = (word) => {
  const arr = word.split(""); // Split the word into an array of characters
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // Pick a random index
    [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap characters using destructuring
  }
  return arr.join(""); // Join the scrambled characters back into a string
};

// Async function to handle the upload process
const upload = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // Connect to MongoDB using the URI from .env
    console.log("✅ Connected to MongoDB"); // Log successful connection

    const raw = fs.readFileSync("./utils/gameQuestions.json"); // Read the questions file
    const questions = JSON.parse(raw); // Parse the JSON into an array of objects

    const withScrambled = questions.map((q) => ({
      ...q, // Copy all original fields
      scrambled: scrambleWord(q.word), // Add a new field: scrambled version of the word
    }));

    await GameQuestion.deleteMany(); // Clear the collection to avoid duplicates
    await GameQuestion.insertMany(withScrambled); // Insert the updated questions

    console.log("✅ Game questions with scrambled words uploaded successfully."); // Log success
    process.exit(); // Exit the process (success)
  } catch (err) {
    console.error("❌ Error:", err); // Log any errors
    process.exit(1); // Exit with error code
  }
};

upload(); // Call the function to run the upload process
