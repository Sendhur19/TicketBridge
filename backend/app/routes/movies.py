from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.session import get_db
from app.models.movie import Movie
from app.models.user import User
from app.schemas.movie import MovieCreate, MovieResponse
from app.routes.auth import get_current_admin_user

router = APIRouter()

@router.post("/", response_model=MovieResponse)
def create_movie(movie: MovieCreate, db: Session = Depends(get_db), admin: User = Depends(get_current_admin_user)):
    db_movie = Movie(
        title=movie.title,
        description=movie.description,
        show_date=movie.show_date,
        show_time=movie.show_time,
        total_seats=movie.total_seats,
        location=movie.location,
        theater_name=movie.theater_name,
        genre=getattr(movie, 'genre', 'Drama'),
        language=getattr(movie, 'language', 'Hindi'),
        duration=getattr(movie, 'duration', '2h 0m'),
        image_url=getattr(movie, 'image_url', ''),
    )
    db.add(db_movie)
    db.commit()
    db.refresh(db_movie)
    return db_movie

@router.get("/", response_model=List[MovieResponse])
def get_movies(skip: int = 0, limit: int = 100, location: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Movie)
    if location:
        query = query.filter(Movie.location.ilike(f"%{location}%"))
    movies = query.offset(skip).limit(limit).all()
    return movies

@router.get("/{movie_id}", response_model=MovieResponse)
def get_movie(movie_id: int, db: Session = Depends(get_db)):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    return movie
