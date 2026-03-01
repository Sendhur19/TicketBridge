from sqlalchemy import Column, Integer, String, Date, Time
from app.db.session import Base

class Movie(Base):
    __tablename__ = "movies"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    description = Column(String, nullable=False)
    show_date = Column(Date, nullable=False)
    show_time = Column(Time, nullable=False)
    total_seats = Column(Integer, nullable=False)
    location = Column(String, index=True, nullable=False, default="Mumbai")
    theater_name = Column(String, index=True, nullable=False, default="Main Theater")
    genre = Column(String, nullable=True, default="Drama")
    language = Column(String, nullable=True, default="Hindi")
    duration = Column(String, nullable=True, default="2h 30m")
    image_url = Column(String, nullable=True, default="")
