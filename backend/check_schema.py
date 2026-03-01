import sqlite3

conn = sqlite3.connect('ticketbridge.db')
c = conn.cursor()

with open('schema_results.txt', 'w') as f:
    f.write("=== BOOKINGS TABLE ===\n")
    c.execute("PRAGMA table_info(bookings)")
    for row in c.fetchall():
        f.write(str(row) + "\n")

    f.write("\n=== MOVIES TABLE ===\n")
    c.execute("PRAGMA table_info(movies)")
    for row in c.fetchall():
        f.write(str(row) + "\n")

    f.write("\n=== SAMPLE BOOKINGS (user_id=4) ===\n")
    c.execute("SELECT id, user_id, movie_id, seat_number, booking_status, booking_time FROM bookings WHERE user_id=4 LIMIT 5")
    for row in c.fetchall():
        f.write(str(row) + "\n")
    
    f.write("\n=== ALL USERS ===\n")
    c.execute("SELECT id, email FROM users")
    for row in c.fetchall():
        f.write(str(row) + "\n")

conn.close()
print("Done - see schema_results.txt")
