// 📦 Import required modules
const mongoose = require("mongoose"); // For MongoDB connection
const fs = require("fs"); // For reading local JSON file
const GameQuestion = require("./models/gameQuestion"); // Mongoose model for storing game questions

// 🔗 Connect to MongoDB named 'anvaya' (make sure MongoDB is running)
mongoose.connect("mongodb://localhost:27017/anvaya", {
  useNewUrlParser: true, // Use new URL parser
  useUnifiedTopology: true, // Use new server discovery and monitoring engine
});

// 🔀 Utility function to shuffle (scramble) a word for the game
function shuffleWord(word) {
  const arr = word.toUpperCase().split(''); // Convert word to uppercase array of characters
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // Pick a random index
    [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elements
  }
  return arr.join(''); // Join characters back into a string
}

// 📤 Main function to read file, format questions, and upload to DB
async function uploadQuestions() {
  try {
    // 📝 Read and parse JSON file containing game questions
    const data = JSON.parse(fs.readFileSync("gameQuestions.json", "utf-8"));

    // 🛠️ Format questions: uppercase word, add scrambled version
    const formatted = data.map((q) => ({
      word: q.word.toUpperCase(),             // Convert word to uppercase
      description: q.description,             // Keep description/hint
      difficulty: q.difficulty,               // Keep difficulty level
      scrambled: shuffleWord(q.word),         // Create scrambled version
    }));

    // ⚠️ Optional: delete old questions before inserting new ones
    await GameQuestion.deleteMany();

    // ✅ Insert formatted questions into MongoDB
    await GameQuestion.insertMany(formatted);

    // 🎉 Success message
    console.log("✅ Game questions uploaded successfully.");
    process.exit(); // Exit script
  } catch (err) {
    // ❌ Handle and log any errors
    console.error("❌ Error uploading game questions:", err);
    process.exit(1); // Exit with error
  }
}

// 🚀 Run the upload function
uploadQuestions();
