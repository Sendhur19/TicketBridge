from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.session import get_db
from app.models.booking import Booking
from app.models.movie import Movie
from app.models.user import User
from app.routes.auth import get_current_admin_user, get_current_user

router = APIRouter()

@router.get("/total-bookings", dependencies=[Depends(get_current_admin_user)])
def get_total_bookings(db: Session = Depends(get_db)):
    total = db.query(Booking).count()
    return {"total_bookings": total}

@router.get("/movie-summary", dependencies=[Depends(get_current_admin_user)])
def get_movie_summary(db: Session = Depends(get_db)):
    summary = db.query(
        Movie.title,
        func.count(Booking.id).label('booking_count')
    ).outerjoin(Booking, Movie.id == Booking.movie_id).group_by(Movie.title).all()
    
    return [
        {"movie_title": row.title, "booking_count": row.booking_count} for row in summary
    ]

@router.get("/my-history")
def get_booking_history(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    history = db.query(Booking).filter(Booking.user_id == current_user.id).all()
    return history
