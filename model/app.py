# ======================= 🚀 SERVER RUN COMMAND =======================
# Run the FastAPI server with auto-reload:
# python -m uvicorn model.app:app --reload

# ======================= 📦 IMPORTS =======================
from fastapi import FastAPI, HTTPException  # FastAPI for creating API routes and handling errors
from fastapi.middleware.cors import CORSMiddleware  # CORS to allow frontend to communicate with backend
from pydantic import BaseModel  # For data validation and request schema
from datetime import datetime  # To generate or handle timestamps
import numpy as np  # Used for numerical array operations and reshaping input
import motor.motor_asyncio  # Asynchronous MongoDB client
from bson import ObjectId  # For handling MongoDB object IDs
import os  # To work with environment variables
from dotenv import load_dotenv  # To load variables from a .env file
from pathlib import Path  # For building OS-independent paths

# ======================= 🌱 LOAD ENVIRONMENT VARIABLES =======================
BASE_DIR = Path(__file__).resolve().parent  # Get the current file's directory
ENV_PATH = BASE_DIR.parent / "Finalbackend" / ".env"  # Set the path to the .env file

if not ENV_PATH.exists():  # Ensure .env file exists before loading
    raise RuntimeError(f"❌ .env file not found at: {ENV_PATH}")

load_dotenv(dotenv_path=ENV_PATH)  # Load environment variables from .env

MONGO_URI = os.getenv("MONGO_URI")  # Get the MongoDB URI from environment
if not MONGO_URI:  # Check if URI is not loaded
    raise RuntimeError("❌ MONGO_URI not loaded from .env")

# ======================= 🧠 LOAD MACHINE LEARNING MODEL =======================
from model.model import model, scaler, label_encoder  # Load ML model, scaler, and encoder

# ======================= 🚀 INITIALIZE FASTAPI APP =======================
app = FastAPI()  # Create a FastAPI instance

# ======================= 🌐 ENABLE CORS =======================
app.add_middleware(  # Allow frontend (any origin) to call backend
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ======================= 🛢️ MONGODB CONNECTION SETUP =======================
client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)  # Connect to MongoDB using Motor
db = client.alp_db  # Access database: alp_db
emotion_collection = db.emotions  # Reference to 'emotions' collection
attempt_collection = db.attempts  # Reference to 'attempts' collection

# ======================= 🧾 CONSTANTS =======================
VALID_EMOTIONS = ['happy', 'sad', 'neutral', 'angry', 'surprised', 'disgusted', 'fearful']  # Allowed emotions
VALID_DIFFICULTIES = ['easy', 'medium', 'hard']  # Allowed difficulty levels

# ======================= 📦 Pydantic SCHEMAS =======================
class LandmarkInput(BaseModel):  # Schema for /predict endpoint
    landmarks: list[float]  # List of facial landmarks

class EmotionSaveRequest(BaseModel):  # Schema to save emotion
    emotion: str
    user_id: str | None = None
    question_id: str | None = None
    timestamp: str | None = None

class AttemptInput(BaseModel):  # Schema for quiz/game attempt
    user_id: str
    is_correct: bool
    response_time: float
    emotion: str
    difficulty: str

# ======================= 🔗 ROOT ENDPOINT =======================
@app.get("/")  # Root route to test if API is live
async def root():
    return {"message": "🎯 Emotion Detection API is Live!"}

# ======================= 🔍 EMOTION PREDICTION ENDPOINT =======================
@app.post("/predict")  # Predict emotion based on landmarks
async def predict(data: LandmarkInput):
    try:
        coords = np.array(data.landmarks).reshape(1, -1)  # Reshape landmarks for model input
        print(f"📥 Received landmarks shape: {coords.shape}")

        input_scaled = scaler.transform(coords)  # Normalize input using pre-fitted scaler
        preds = model.predict(input_scaled)  # Predict using ML model

        pred_class = np.argmax(preds, axis=1)  # Get index of highest probability
        emotion = label_encoder.inverse_transform(pred_class)[0]  # Convert to emotion label

        print(f"🧠 Predicted emotion: {emotion}")
        return {"emotion": emotion, "probabilities": preds.tolist()[0]}  # Return result
    except Exception as e:
        print(f"❌ Prediction error: {str(e)}")
        return {"emotion": None, "error": str(e)}  # Error response

# ======================= 💾 SAVE EMOTION ENDPOINT =======================
@app.post("/save-emotion")  # Save detected emotion to DB
async def save_emotion(data: EmotionSaveRequest):
    try:
        entry = data.dict()  # Convert to dictionary
        entry["timestamp"] = entry["timestamp"] or datetime.now().isoformat()  # Add current timestamp if missing

        result = await emotion_collection.insert_one(entry)  # Save to DB
        print(f"✅ Emotion saved with id: {result.inserted_id}")
        return {"message": "Emotion saved successfully", "id": str(result.inserted_id)}
    except Exception as e:
        print(f"❌ Error saving emotion: {str(e)}")
        return {"error": str(e)}

# ======================= 📝 SUBMIT QUIZ ATTEMPT ENDPOINT =======================
@app.post("/submit-attempt")  # Submit quiz/game attempt
async def submit_attempt(data: AttemptInput):
    try:
        if data.emotion not in VALID_EMOTIONS:  # Validate emotion
            raise HTTPException(status_code=400, detail=f"Invalid emotion '{data.emotion}'")

        if data.difficulty not in VALID_DIFFICULTIES:  # Validate difficulty
            raise HTTPException(status_code=400, detail=f"Invalid difficulty '{data.difficulty}'")

        try:
            user_obj_id = ObjectId(data.user_id)  # Validate user ID format
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid user_id format (must be a valid ObjectId)")

        entry = {  # Create DB entry
            "user_id": user_obj_id,
            "is_correct": data.is_correct,
            "response_time": data.response_time,
            "emotion": data.emotion,
            "difficulty": data.difficulty
        }

        result = await attempt_collection.insert_one(entry)  # Save attempt to DB
        print(f"✅ Attempt saved with id: {result.inserted_id}")
        return {"message": "Attempt saved", "id": str(result.inserted_id)}

    except HTTPException as he:
        raise he  # Raise validation errors
    except Exception as e:
        print(f"❌ Error saving attempt: {str(e)}")
        return {"error": str(e)}  # Other errors
