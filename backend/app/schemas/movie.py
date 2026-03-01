from pydantic import BaseModel
from datetime import date, time
from typing import Optional

class MovieBase(BaseModel):
    title: str
    description: str
    show_date: date
    show_time: time
    total_seats: int
    location: str
    theater_name: str
    genre: Optional[str] = "Drama"
    language: Optional[str] = "Hindi"
    duration: Optional[str] = "2h 0m"
    image_url: Optional[str] = ""

class MovieCreate(MovieBase):
    pass

class MovieResponse(MovieBase):
    id: int

    class Config:
        from_attributes = True
