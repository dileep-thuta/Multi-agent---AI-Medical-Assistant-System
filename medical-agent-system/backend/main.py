from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
import shutil
import os
from .ai_engine import SymptomPredictor, RAGPipeline

app = FastAPI()

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Engines
predictor = SymptomPredictor()
rag = RAGPipeline()
UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
def read_root():
    return {"status": "Medical AI Backend Online"}

@app.post("/analyze-symptoms")
async def analyze_symptoms(text: str = Form(...)):
    print(f"Analyzing symptoms: {text}")
    result = predictor.predict(text)
    return JSONResponse(content=result)

@app.post("/process-report")
async def process_report(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    print(f"Ingesting report: {file.filename}")
    num_chunks = await rag.ingest_document(file_path, file.filename)
    
    # Auto-analyze after upload
    analysis = rag.query_report("critical findings headers summary")
    
    return {
        "status": "success", 
        "chunks_processed": num_chunks,
        "initial_analysis": analysis
    }

@app.post("/chat-report")
async def chat_report(query: str = Form(...)):
    response = rag.query_report(query)
    return response

@app.post("/voice-command")
async def voice_command(transcript: str = Form(...)):
    # Simple router for voice commands
    transcript = transcript.lower()
    
    if "symptom" in transcript or "feel" in transcript:
        return predictor.predict(transcript)
    
    return {"message": "Command recognized but no specific action mapped.", "transcript": transcript}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
