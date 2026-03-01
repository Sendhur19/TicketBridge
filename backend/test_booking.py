import requests
from pprint import pprint

BASE_URL = "http://localhost:8000/api"

# 1. Register a test user
register_data = {
    "name": "Test User",
    "email": "testuser7@example.com",
    "password": "password123",
    "mobile_number": "1234567890"
}
requests.post(f"{BASE_URL}/auth/register", json=register_data)

# 2. Login
login_data = {
    "username": "testuser7@example.com",
    "password": "password123"
}
resp = requests.post(f"{BASE_URL}/auth/login", data=login_data)
token = resp.json().get("access_token")
print("Login token:", bool(token))

# 3. Create Booking
headers = {
    "Authorization": f"Bearer {token}",
    "Content-Type": "application/json"
}
booking_data = {
    "movie_id": 1,
    "seat_numbers": ["A1"],
    "email": "testuser7@example.com",
    "mobile_number": "1234567890",
    "seat_category": "Standard",
    "price_per_ticket": 100,
    "total_amount": 100
}

b_resp = requests.post(f"{BASE_URL}/bookings/confirm", json=booking_data, headers=headers)
print("Booking Status:", b_resp.status_code)
try:
    pprint(b_resp.json())
except:
    print(b_resp.text)
