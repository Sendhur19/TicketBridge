from pydantic import BaseModel, field_validator
from datetime import datetime, date, time
from typing import Optional, Any


class BookingCreate(BaseModel):
    movie_id: int
    seat_numbers: list[str]
    email: Optional[str] = None
    mobile_number: Optional[str] = None
    seat_category: Optional[str] = None
    price_per_ticket: Optional[int] = None
    total_amount: Optional[int] = None
    payment_status: Optional[str] = "PENDING"


class BookingResponse(BaseModel):
    id: int
    user_id: int
    movie_id: int
    seat_number: str
    email: Optional[str] = None
    mobile_number: Optional[str] = None
    seat_category: Optional[str] = None
    price_per_ticket: Optional[int] = None
    total_amount: Optional[int] = None
    payment_status: Optional[str] = "PENDING"
    booking_time: Optional[datetime] = None
    booking_status: Optional[str] = "CONFIRMED"

    model_config = {"from_attributes": True}


class MovieBrief(BaseModel):
    id: int
    title: str
    show_date: Optional[str] = None
    show_time: Optional[str] = None
    theater_name: Optional[str] = None
    image_url: Optional[str] = None

    model_config = {"from_attributes": True}

    @field_validator("show_date", mode="before")
    @classmethod
    def serialize_date(cls, v: Any) -> Optional[str]:
        if v is None:
            return None
        if isinstance(v, (date,)):
            return v.strftime("%Y-%m-%d")
        return str(v)

    @field_validator("show_time", mode="before")
    @classmethod
    def serialize_time(cls, v: Any) -> Optional[str]:
        if v is None:
            return None
        if isinstance(v, time):
            return v.strftime("%H:%M")
        return str(v)


class MyBookingResponse(BaseModel):
    id: int
    user_id: int
    movie_id: int
    seat_number: str
    seat_category: Optional[str] = None
    price_per_ticket: Optional[int] = None
    total_amount: Optional[int] = None
    booking_time: Optional[datetime] = None
    booking_status: Optional[str] = "CONFIRMED"
    movie: Optional[MovieBrief] = None

    model_config = {"from_attributes": True}
