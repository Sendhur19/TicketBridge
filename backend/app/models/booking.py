from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.session import Base

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    movie_id = Column(Integer, ForeignKey("movies.id"), nullable=False)
    seat_number = Column(String, nullable=False)
    email = Column(String, nullable=True)
    mobile_number = Column(String, nullable=True)
    seat_category = Column(String, nullable=True)
    price_per_ticket = Column(Integer, nullable=True)
    total_amount = Column(Integer, nullable=True)
    payment_status = Column(String, default="PENDING") # PENDING, PAID, FAILED
    booking_status = Column(String, default="CONFIRMED") # CONFIRMED, CANCELED
    booking_time = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User")
    movie = relationship("Movie")
