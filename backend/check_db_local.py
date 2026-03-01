import sqlite3
import os

def check_db():
    db_path = 'e:/PineSphere_task01/TicketBridge/backend/ticketbridge.db'
    if not os.path.exists(db_path):
        print(f"Database not found at {db_path}")
        return

    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        print("--- Bookings ---")
        cursor.execute("SELECT id, user_id, movie_id, seat_number, booking_status FROM bookings")
        rows = cursor.fetchall()
        for row in rows:
            print(row)
            
        print("\n--- Movies ---")
        cursor.execute("SELECT id, title, location FROM movies")
        rows = cursor.fetchall()
        for row in rows:
            print(row)

        print("\n--- Users ---")
        cursor.execute("SELECT id, email FROM users")
        rows = cursor.fetchall()
        for row in rows:
            print(row)
            
        conn.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_db()
