from sqlalchemy.orm import Session
from datetime import date, time
from app.models.movie import Movie
from app.models.user import User
from app.core.security import get_password_hash

def seed_data(db: Session):
    # Check if admin already exists
    admin = db.query(User).filter(User.email == "admin@ticketbridge.com").first()
    if not admin:
        admin = User(
            email="admin@ticketbridge.com",
            hashed_password=get_password_hash("admin123"),
            is_admin=True
        )
        db.add(admin)
        db.commit()
        db.refresh(admin)

    # Check if movies exist
    if db.query(Movie).count() == 0:
        movies = [
            Movie(
                title="Dune: Part Two",
                description="Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
                show_date=date(2025, 3, 1),
                show_time=time(18, 0),
                total_seats=100,
                location="Mumbai",
                theater_name="PVR ICON",
                genre="Sci-Fi",
                language="English",
                duration="2h 46m"
            ),
            Movie(
                title="Singham Again",
                description="The world's biggest cop universe is back with Singham, Simmba, and Sooryavanshi joining forces.",
                show_date=date(2025, 3, 2),
                show_time=time(20, 30),
                total_seats=120,
                location="Mumbai",
                theater_name="Mani Cinema",
                genre="Action",
                language="Hindi",
                duration="2h 30m"
            ),
            Movie(
                title="Inception",
                description="A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                show_date=date(2025, 3, 1),
                show_time=time(15, 0),
                total_seats=80,
                location="Delhi",
                theater_name="Cinepolis",
                genre="Sci-Fi",
                language="English",
                duration="2h 28m"
            ),
            Movie(
                title="Kantara",
                description="A folklore-based action thriller set in a village in Karnataka.",
                show_date=date(2025, 3, 3),
                show_time=time(21, 0),
                total_seats=60,
                location="Bangalore",
                theater_name="Inox",
                genre="Drama",
                language="Kannada",
                duration="2h 20m"
            )
        ]
        db.add_all(movies)
        db.commit()
