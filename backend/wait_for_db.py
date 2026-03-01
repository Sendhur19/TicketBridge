"""
Simple script to wait until the PostgreSQL database is reachable.
Uses psycopg2 (already in requirements.txt) so no OS packages are needed.
"""
import time
import os
import psycopg2

db_url = os.environ.get("DATABASE_URL", "")
print(f"Waiting for database at {db_url}...")

while True:
    try:
        conn = psycopg2.connect(db_url)
        conn.close()
        print("Database is ready!")
        break
    except psycopg2.OperationalError as e:
        print(f"DB not ready yet: {e}")
        time.sleep(2)
