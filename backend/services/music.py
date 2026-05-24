import requests
import os
from dotenv import load_dotenv

load_dotenv()

SUNO_API_KEY = os.getenv("SUNO_API_KEY")
SUNO_API_URL = "https://api.suno.ai/v1"  # Replace with actual Suno API endpoint

def generate_music(lyrics: str, mood: str) -> str:
    """Generate music using Suno API (or alternative music generation service)"""
    
    headers = {
        "Authorization": f"Bearer {SUNO_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "lyrics": lyrics,
        "mood": mood,
        "style": "pop"
    }
    
    try:
        response = requests.post(
            f"{SUNO_API_URL}/generate",
            json=payload,
            headers=headers,
            timeout=60
        )
        response.raise_for_status()
        
        result = response.json()
        return result.get("audio_url", "")
    except requests.exceptions.RequestException as e:
        raise Exception(f"Failed to generate music: {str(e)}")
