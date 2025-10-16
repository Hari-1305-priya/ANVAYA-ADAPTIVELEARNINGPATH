// 📦 Import required modules
const mongoose = require("mongoose");        // ODM for MongoDB
const fs = require("fs");                    // For reading files
const path = require("path");                // For handling file paths
require("dotenv").config();                  // Loads environment variables from .env file

// 🔄 Import the Mongoose model for game questions
const GameQuestion = require("./models/gameQuestion");

// 🔀 Utility function to scramble a given word randomly
function shuffleWord(word) {
  const arr = word.toUpperCase().split('');  // Convert word to uppercase and split into array of letters
  for (let i = arr.length - 1; i > 0; i--) { // Loop from end of array
    const j = Math.floor(Math.random() * (i + 1)); // Pick random index
    [arr[i], arr[j]] = [arr[j], arr[i]];     // Swap current and random letter
  }
  return arr.join('');                       // Join the letters back into a string
}

// 📤 Async function to read, format, and upload questions to DB
async function uploadQuestions() {
  try {
    // 📁 Get absolute path to the JSON file in "utils/gameQuestions.json"
    const filePath = path.join(__dirname, "utils", "gameQuestions.json");

    // 📖 Read and parse the JSON file
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    // 🛠️ Format each question: uppercase word, generate scrambled word
    const formatted = data.map((q) => ({
      word: q.word.toUpperCase(),          // Convert word to uppercase
      description: q.description,          // Copy description (hint)
      difficulty: q.difficulty,            // Copy difficulty level (easy, medium, hard)
      scrambled: shuffleWord(q.word),      // Generate scrambled version
    }));

    // 🧹 Clear existing questions from the collection (optional reset)
    await GameQuestion.deleteMany();

    // ➕ Insert the new formatted questions into the collection
    await GameQuestion.insertMany(formatted);

    // ✅ Log success and exit
    console.log("✅ Game questions uploaded successfully.");
    process.exit();                        // Exit program normally
  } catch (err) {
    // ❌ Log any error and exit with error code
    console.error("❌ Error uploading game questions:", err);
    process.exit(1);                       // Exit with failure
  }
}

// 🌐 Connect to MongoDB using connection string from .env
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    // ✅ Connected to MongoDB successfully
    console.log("✅ Connected to MongoDB");

    // 📥 Start uploading questions after connection is established
    uploadQuestions();
  })
  .catch((err) => {
    // ❌ Log connection error and exit
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });
