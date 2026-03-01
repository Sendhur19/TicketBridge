from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from app.db.session import get_db
from app.models.booking import Booking
from app.models.user import User
from app.routes.auth import get_current_user
from app.workers.tasks import process_payment
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/simulate")
def simulate_payment(booking_ids: List[int], background_tasks: BackgroundTasks, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """
    Simulate payment for the given bookings.
    """
    # Verify bookings belong to the current user
    bookings = db.query(Booking).filter(Booking.id.in_(booking_ids), Booking.user_id == current_user.id).all()
    if len(bookings) != len(booking_ids):
        raise HTTPException(status_code=403, detail="Unauthorized or invalid bookings")

    background_tasks.add_task(process_payment, booking_ids)
    
    return {"message": "Payment processing initiated", "booking_ids": booking_ids}
