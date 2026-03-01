from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session, joinedload
from typing import Optional, List
from app.db.session import get_db
from app.models.booking import Booking
from app.models.movie import Movie
from app.models.user import User
from app.schemas.booking import BookingCreate, BookingResponse, MyBookingResponse
from app.routes.auth import get_current_user
from app.services.redis_lock import lock_seat, unlock_seat
from app.workers.tasks import send_booking_confirmation_email, process_payment
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.get("/my", response_model=List[MyBookingResponse])
def get_my_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Return the current authenticated user's bookings with movie details."""
    bookings = db.query(Booking).options(joinedload(Booking.movie)).filter(Booking.user_id == current_user.id).all()
    return bookings

@router.post("/confirm", response_model=List[BookingResponse])
def confirm_booking(booking_in: BookingCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """
    Alias for creating a booking used by the confirmation workflow.
    """
    return create_booking(booking_in, background_tasks, db, current_user)

@router.post("/", response_model=List[BookingResponse])
def create_booking(booking_in: BookingCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # 1. Check if movie exists
    movie = db.query(Movie).filter(Movie.id == booking_in.movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")

    if not booking_in.seat_numbers:
        raise HTTPException(status_code=400, detail="No seats selected")

    # 2. Check if any seat is already booked in database
    existing_bookings = db.query(Booking).filter(
        Booking.movie_id == booking_in.movie_id,
        Booking.seat_number.in_(booking_in.seat_numbers),
        Booking.booking_status == "CONFIRMED"
    ).all()

    if existing_bookings:
        raise HTTPException(status_code=400, detail="One or more seats are already permanently booked")

    # 3. Attempt to acquire Redis Lock for all seats
    locked_seats = []
    for seat in booking_in.seat_numbers:
        if lock_seat(booking_in.movie_id, seat, current_user.id):
            locked_seats.append(seat)
        else:
            # Rollback locks acquired so far
            for ls in locked_seats:
                unlock_seat(booking_in.movie_id, ls, current_user.id)
            raise HTTPException(status_code=409, detail=f"Seat {seat} currently reserved by another user")

    new_bookings = []
    # 4. Save to Database
    try:
        for seat in booking_in.seat_numbers:
            b = Booking(
                user_id=current_user.id,
                movie_id=booking_in.movie_id,
                seat_number=seat,
                email=booking_in.email,
                mobile_number=booking_in.mobile_number,
                seat_category=booking_in.seat_category,
                price_per_ticket=booking_in.price_per_ticket,
                total_amount=booking_in.total_amount,
                payment_status=booking_in.payment_status or "PENDING",
                booking_status="CONFIRMED"
            )
            db.add(b)
            new_bookings.append(b)

        db.commit()
        for b in new_bookings:
            db.refresh(b)

        # 5. Schedule email via FastAPI BackgroundTasks (non-blocking)
        target_email = booking_in.email or current_user.email
        seat_info = f"{booking_in.seat_category} - {', '.join(booking_in.seat_numbers)}" if booking_in.seat_category else ", ".join(booking_in.seat_numbers)
        background_tasks.add_task(
            send_booking_confirmation_email,
            user_email=target_email,
            movie_title=movie.title,
            seat_number=seat_info,
            booking_id=new_bookings[0].id,
            category=booking_in.seat_category,
            total_paid=booking_in.total_amount
        )
        logger.info(f"Email task scheduled for {target_email}")

    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        for ls in locked_seats:
            unlock_seat(booking_in.movie_id, ls, current_user.id)
        logger.error(f"Booking failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error during booking")

    return new_bookings

@router.post("/pay")
def pay_for_bookings(booking_ids: List[int], background_tasks: BackgroundTasks, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """
    Simulate payment for the given bookings.
    """
    bookings = db.query(Booking).filter(Booking.id.in_(booking_ids), Booking.user_id == current_user.id).all()
    if len(bookings) != len(booking_ids):
        raise HTTPException(status_code=403, detail="Unauthorized or invalid bookings")

    background_tasks.add_task(process_payment, booking_ids)
    return {"message": "Payment processing initiated", "booking_ids": booking_ids}

@router.get("/", response_model=List[BookingResponse])
def get_bookings(movie_id: Optional[int] = None, db: Session = Depends(get_db)):
    query = db.query(Booking)
    if movie_id:
        query = query.filter(Booking.movie_id == movie_id)
    return query.all()
