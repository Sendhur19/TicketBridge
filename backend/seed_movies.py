"""
Seed script for TicketBridge database.
Run from the backend directory:
  python seed_movies.py

This populates the movies table with sample data matching the cities
shown in the frontend city selection UI (Mumbai, Delhi, Bangalore, etc.)
"""
from app.db.session import SessionLocal, engine, Base
from app.models.movie import Movie
from app.models.user import User
from app.core.security import get_password_hash
from sqlalchemy.sql import text
from datetime import date, time

# Ensure tables exist (local SQLite dev)
Base.metadata.create_all(bind=engine)

def seed():
    db = SessionLocal()

    try:
        # Clear existing data
        db.execute(text("DELETE FROM bookings"))
        db.query(Movie).delete()
        db.commit()

        movies = [
            # --- Mumbai ---
            Movie(
                title="Inception",
                description="A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
                show_date=date(2026, 3, 10),
                show_time=time(18, 30),
                total_seats=96,
                location="Mumbai",
                theater_name="PVR ICON Andheri",
                genre="Sci-Fi, Thriller",
                language="English",
                duration="2h 28m",
                image_url="https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&q=80",
            ),
            Movie(
                title="Pathaan",
                description="An exiled spy returns to India to take on a deadly mercenary who has targeted the nation.",
                show_date=date(2026, 3, 11),
                show_time=time(20, 0),
                total_seats=96,
                location="Mumbai",
                theater_name="INOX Megaplex",
                genre="Action",
                language="Hindi",
                duration="2h 26m",
                image_url="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
            ),
            Movie(
                title="Dune: Part Two",
                description="Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family.",
                show_date=date(2026, 3, 12),
                show_time=time(19, 0),
                total_seats=80,
                location="Mumbai",
                theater_name="Cinepolis Viviana",
                genre="Sci-Fi, Adventure",
                language="English",
                duration="2h 46m",
                image_url="https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=400&q=80",
            ),
            # --- Delhi ---
            Movie(
                title="Animal",
                description="A son's intense love for his father shapes his ruthless personality as he rises through the ranks of power.",
                show_date=date(2026, 3, 10),
                show_time=time(19, 30),
                total_seats=96,
                location="Delhi",
                theater_name="PVR Select Citywalk",
                genre="Action, Drama",
                language="Hindi",
                duration="3h 21m",
                image_url="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80",
            ),
            Movie(
                title="The Dark Knight",
                description="Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and DA Harvey Dent.",
                show_date=date(2026, 3, 11),
                show_time=time(21, 0),
                total_seats=80,
                location="Delhi",
                theater_name="INOX South Extension",
                genre="Action, Crime",
                language="English",
                duration="2h 32m",
                image_url="https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80",
            ),
            # --- Bangalore ---
            Movie(
                title="KGF Chapter 2",
                description="The bloodthirsty brother of Garuda gives a death warrant for Rocky, who is now expanding his empire.",
                show_date=date(2026, 3, 10),
                show_time=time(17, 0),
                total_seats=120,
                location="Bangalore",
                theater_name="PVR Forum Mall",
                genre="Action",
                language="Kannada",
                duration="2h 48m",
                image_url="https://images.unsplash.com/photo-1621961458348-f013d219b50c?w=400&q=80",
            ),
            Movie(
                title="Interstellar",
                description="A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
                show_date=date(2026, 3, 12),
                show_time=time(20, 30),
                total_seats=80,
                location="Bangalore",
                theater_name="Cinepolis Orion Mall",
                genre="Sci-Fi, Drama",
                language="English",
                duration="2h 49m",
                image_url="https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80",
            ),
            # --- Hyderabad ---
            Movie(
                title="Pushpa: The Rise",
                description="A coolie rises through the ranks of a red sandalwood smuggling syndicate in the Seshachalam forests.",
                show_date=date(2026, 3, 11),
                show_time=time(18, 0),
                total_seats=100,
                location="Hyderabad",
                theater_name="AMB Cinemas",
                genre="Action, Drama",
                language="Telugu",
                duration="2h 59m",
                image_url="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80",
            ),
            Movie(
                title="Avengers: Endgame",
                description="The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
                show_date=date(2026, 3, 13),
                show_time=time(20, 0),
                total_seats=120,
                location="Hyderabad",
                theater_name="PVR IMAX Irrum Manzil",
                genre="Action, Adventure",
                language="English",
                duration="3h 1m",
                image_url="https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?w=400&q=80",
            ),
            # --- Chennai ---
            Movie(
                title="Leo",
                description="A mild-mannered café owner's dark past catches up with him when his family is put in danger.",
                show_date=date(2026, 3, 10),
                show_time=time(19, 0),
                total_seats=96,
                location="Chennai",
                theater_name="Sathyam Cinemas",
                genre="Action, Thriller",
                language="Tamil",
                duration="2h 44m",
                image_url="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80",
            ),
            Movie(
                title="Jailer",
                description="A retired jailer goes on a manhunt to find the culprits who harmed his son.",
                show_date=date(2026, 3, 11),
                show_time=time(17, 30),
                total_seats=100,
                location="Chennai",
                theater_name="INOX VR Chennai",
                genre="Action, Drama",
                language="Tamil",
                duration="2h 48m",
                image_url="https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80",
            ),
            Movie(
                title="Vettaiyan",
                description="A veteran police officer confronts a dangerous gangster while questioning his own brutal methods.",
                show_date=date(2026, 3, 13),
                show_time=time(21, 0),
                total_seats=80,
                location="Chennai",
                theater_name="Rohini Silver Screens",
                genre="Action, Crime",
                language="Tamil",
                duration="2h 40m",
                image_url="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80",
            ),
            # --- Kolkata ---
            Movie(
                title="Rocky Aur Rani Kii Prem Kahaani",
                description="Two people from vastly different backgrounds fall in love and navigate family expectations.",
                show_date=date(2026, 3, 12),
                show_time=time(17, 30),
                total_seats=80,
                location="Kolkata",
                theater_name="INOX South City",
                genre="Drama, Romance",
                language="Hindi",
                duration="2h 48m",
                image_url="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80",
            ),
            Movie(
                title="The Bucket List",
                description="Two terminally ill men escape from a cancer ward and head off on a road trip with a wish list.",
                show_date=date(2026, 3, 10),
                show_time=time(19, 0),
                total_seats=96,
                location="Kolkata",
                theater_name="PVR Mani Square",
                genre="Drama, Comedy",
                language="English",
                duration="1h 37m",
                image_url="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
            ),
            Movie(
                title="Pather Panchali",
                description="A classic Bengali masterpiece following Apu's childhood in rural Bengal.",
                show_date=date(2026, 3, 14),
                show_time=time(18, 0),
                total_seats=60,
                location="Kolkata",
                theater_name="Nandan Cinema",
                genre="Drama",
                language="Bengali",
                duration="2h 5m",
                image_url="https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&q=80",
            ),
            # --- Pune ---
            Movie(
                title="Dunki",
                description="A group of friends attempts to immigrate to the UK using an illegal route called 'donkey flight'.",
                show_date=date(2026, 3, 11),
                show_time=time(20, 30),
                total_seats=80,
                location="Pune",
                theater_name="PVR Pavilion Mall",
                genre="Drama, Comedy",
                language="Hindi",
                duration="2h 41m",
                image_url="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
            ),
            Movie(
                title="Mission Impossible: Dead Reckoning",
                description="Ethan Hunt and his IMF team must track down a terrifying new weapon before it falls into the wrong hands.",
                show_date=date(2026, 3, 12),
                show_time=time(18, 0),
                total_seats=100,
                location="Pune",
                theater_name="Cinepolis Amanora Mall",
                genre="Action, Thriller",
                language="English",
                duration="2h 43m",
                image_url="https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80",
            ),
            Movie(
                title="Sairat",
                description="Two young people from different social strata fall in love and face the wrath of caste prejudice.",
                show_date=date(2026, 3, 13),
                show_time=time(16, 0),
                total_seats=80,
                location="Pune",
                theater_name="INOX Baner",
                genre="Romance, Drama",
                language="Marathi",
                duration="2h 55m",
                image_url="https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=400&q=80",
            ),
            # --- Ahmedabad ---
            Movie(
                title="Adipurush",
                description="A warrior seeks to rescue his abducted wife from the evil demon king and his army.",
                show_date=date(2026, 3, 10),
                show_time=time(18, 0),
                total_seats=100,
                location="Ahmedabad",
                theater_name="INOX Himalaya Mall",
                genre="Mythology, Action",
                language="Hindi",
                duration="2h 39m",
                image_url="https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=400&q=80",
            ),
            Movie(
                title="Oppenheimer",
                description="The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
                show_date=date(2026, 3, 11),
                show_time=time(19, 30),
                total_seats=96,
                location="Ahmedabad",
                theater_name="PVR Acropolis Mall",
                genre="History, Drama, Biography",
                language="English",
                duration="3h 0m",
                image_url="https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?w=400&q=80",
            ),
            Movie(
                title="Tu Jhoothi Main Makkaar",
                description="A serial heartbreaker meets his match when hired to break off a relationship, but finds himself falling for the woman.",
                show_date=date(2026, 3, 13),
                show_time=time(20, 0),
                total_seats=80,
                location="Ahmedabad",
                theater_name="Cinepolis AlphaOne",
                genre="Romance, Comedy",
                language="Hindi",
                duration="2h 39m",
                image_url="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80",
            ),
        ]

        db.add_all(movies)
        db.commit()
        print(f"✅ Seeded {len(movies)} movies across Indian cities successfully!")

        # Create a default admin user if not exists
        existing_admin = db.query(User).filter(User.email == "admin@ticketbridge.com").first()
        if not existing_admin:
            admin = User(
                email="admin@ticketbridge.com",
                hashed_password=get_password_hash("admin123"),
                is_admin=True
            )
            db.add(admin)
            db.commit()
            print("✅ Admin user created: admin@ticketbridge.com / admin123")
        else:
            print("ℹ️  Admin user already exists.")

    except Exception as e:
        db.rollback()
        print(f"❌ Seeding failed: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed()
