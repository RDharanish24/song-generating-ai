from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class GenerateSongRequest(BaseModel):
    recipientName: str
    occasion: str
    mood: str

class SongResponse(BaseModel):
    id: str
    title: str
    recipientName: str
    occasion: str
    mood: str
    lyrics: Optional[str] = None
    audioUrl: Optional[str] = None
    status: str
    createdAt: datetime

    class Config:
        from_attributes = True
