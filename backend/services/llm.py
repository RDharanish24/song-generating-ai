import openai
import os
from dotenv import load_dotenv

load_dotenv()

openai.api_key = os.getenv("OPENAI_API_KEY")

def generate_lyrics(recipient_name: str, occasion: str, mood: str) -> str:
    """Generate song lyrics using OpenAI API"""
    
    prompt = f"""Generate creative and personalized song lyrics for:
    - Recipient: {recipient_name}
    - Occasion: {occasion}
    - Mood: {mood}
    
    The song should be heartfelt, original, and appropriate for the occasion.
    Return only the lyrics without any additional commentary."""
    
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a creative songwriter who writes personalized songs."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.7,
        max_tokens=1000
    )
    
    return response.choices[0].message.content.strip()
