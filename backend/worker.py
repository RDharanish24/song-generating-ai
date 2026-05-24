from celery import Celery
import os
from dotenv import load_dotenv
from .services.llm import generate_lyrics
from .services.music import generate_music
from .database import SessionLocal, Song

load_dotenv()

# Initialize Celery
celery_app = Celery(
    'ai_song_generator',
    broker=os.getenv('REDIS_URL', 'redis://localhost:6379'),
    backend=os.getenv('REDIS_URL', 'redis://localhost:6379')
)

@celery_app.task(bind=True)
def generate_song_task(self, song_id: str):
    """Background task to generate a song"""
    db = SessionLocal()
    try:
        song = db.query(Song).filter(Song.id == song_id).first()
        if not song:
            return {"error": "Song not found"}
        
        # Update status to processing
        song.status = "processing"
        db.commit()
        
        # Generate lyrics
        lyrics = generate_lyrics(
            recipient_name=song.recipientName,
            occasion=song.occasion,
            mood=song.mood
        )
        
        # Generate music
        audio_url = generate_music(lyrics, song.mood)
        
        # Update song with results
        song.lyrics = lyrics
        song.audioUrl = audio_url
        song.status = "completed"
        db.commit()
        
        return {"status": "completed", "song_id": song_id}
    except Exception as e:
        song.status = "failed"
        db.commit()
        return {"error": str(e), "song_id": song_id}
    finally:
        db.close()
