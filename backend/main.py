from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv
from .schemas import GenerateSongRequest, SongResponse
from .database import engine, SessionLocal, Song
from .worker import generate_song_task
import uuid
from sqlalchemy.orm import Session

load_dotenv()

# Event handlers
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Starting AI Song Generator API...")
    yield
    # Shutdown
    print("Shutting down AI Song Generator API...")

app = FastAPI(
    title="AI Song Generator API",
    description="Generate personalized songs using AI",
    version="0.1.0",
    lifespan=lifespan
)

# CORS middleware
origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/generate", response_model=SongResponse)
async def generate_song(request: GenerateSongRequest, background_tasks: BackgroundTasks):
    """Generate a new song with the provided parameters"""
    db = SessionLocal()
    try:
        song_id = str(uuid.uuid4())
        
        db_song = Song(
            id=song_id,
            title=f"Song for {request.recipientName}",
            recipientName=request.recipientName,
            occasion=request.occasion,
            mood=request.mood,
            status="pending"
        )
        db.add(db_song)
        db.commit()
        
        # Queue background task
        background_tasks.add_task(generate_song_task, song_id)
        
        return SongResponse.from_orm(db_song)
    finally:
        db.close()

@app.get("/api/songs/{song_id}", response_model=SongResponse)
async def get_song(song_id: str):
    """Retrieve a song by ID"""
    db = SessionLocal()
    try:
        song = db.query(Song).filter(Song.id == song_id).first()
        if not song:
            raise HTTPException(status_code=404, detail="Song not found")
        return SongResponse.from_orm(song)
    finally:
        db.close()

@app.get("/api/songs/{song_id}/status")
async def get_song_status(song_id: str):
    """Poll the status of a song generation"""
    db = SessionLocal()
    try:
        song = db.query(Song).filter(Song.id == song_id).first()
        if not song:
            raise HTTPException(status_code=404, detail="Song not found")
        return {"status": song.status}
    finally:
        db.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
