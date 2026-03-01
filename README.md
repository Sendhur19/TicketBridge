# TicketBridge 🎬🎟️

TicketBridge is a full-stack Movie Ticket Booking Application built with a modern tech stack to handle authentication, movie management, concurrent seat bookings with Redis, and background processing via Celery.

## Features

* **User Authentication**: Secure JWT-based login and registration (with bcrypt password hashing).
* **Movie Events Management**: Admin can create movies, users can view available movies.
* **Seat Booking**: Users can concurrently book seats. 
* **Redis Seat Locking**: Prevents double-booking by temporarily locking a seat for 2 minutes while a user completes their booking.
* **Background Processing**: Celery workers handle asynchronous tasks like sending simulated email confirmations upon a successful booking.
* **Reporting APIs**: Endpoints to fetch total bookings, movie-wise summary, and individual user booking history.
* **Modern Frontend**: Built with React (Vite) and Tailwind CSS for a clean, responsive UI.

## Tech Stack

* **Backend**: Python, FastAPI, Uvicorn, SQLAlchemy ORM, Alembic
* **Database**: PostgreSQL
* **Caching/Queue**: Redis (Seat locking), Celery (Background jobs)
* **Frontend**: React (Functional Components + Hooks), Tailwind CSS, Vite, Axios
* **Infrastructure**: Docker & Docker Compose

## Project Structure

```text
TicketBridge/
├── backend/
│   ├── alembic/              # Alembic migrations folder
│   ├── app/                  # FastAPI Application Code
│   │   ├── core/             # Configuration and Security utilities
│   │   ├── db/               # Database session setup
│   │   ├── models/           # SQLAlchemy Models
│   │   ├── schemas/          # Pydantic Schemas
│   │   ├── routes/           # API Endpoints
│   │   ├── services/         # Redis Lock Services
│   │   └── workers/          # Celery background tasks
│   ├── alembic.ini           # Alembic Configuration
│   ├── requirements.txt      # Python Dependencies
│   └── Dockerfile            # Backend image definition
├── frontend/
│   ├── src/                  # React Application Code
│   │   ├── components/       # Shared UI components (Navbar, ProtectedRoute)
│   │   ├── pages/            # Full page views
│   │   └── services/         # Axios API Client setup
│   ├── package.json          # Node Dependencies
│   ├── tailwind.config.js    # Tailwind configuration
│   ├── vite.config.js        # Vite configuration
│   └── Dockerfile            # Frontend image definition
├── docker-compose.yml        # Orchestrates the containers
└── .env                      # Environment Variables
```

## Running the Application

This project is fully containerized. You just need Docker and Docker Compose installed.

1. Clone the repository and navigate to the project directory:
   ```bash
   git clone <repo-url>
   cd TicketBridge
   ```

2. **Create the environment file** (required — this file is not committed to git):
   ```bash
   # Windows (PowerShell / CMD)
   copy .env.production.example .env.production

   # Linux / macOS
   cp .env.production.example .env.production
   ```

3. Start the services using Docker Compose:
   ```bash
   docker-compose up --build
   ```

   This command will build and start 5 containers:
   - `ticketbridge-db` (PostgreSQL)
   - `ticketbridge-redis` (Redis)
   - `ticketbridge-backend` (FastAPI backend running on port 8000)
   - `ticketbridge-worker` (Celery background worker)
   - `ticketbridge-frontend` (React app running on port 5173)

3. Access the Application:
   - **Frontend**: http://localhost:5173 
   - **Backend API Docs**: http://localhost:8000/docs
   
## Available APIs

* `POST /api/auth/register` - Create a new user (Check `is_admin` to create an admin account)
* `POST /api/auth/login` - Authenticate and receive a JWT token
* `POST /api/movies/` - Create a movie event (Admin Only)
* `GET /api/movies/` - List all movies
* `POST /api/bookings/` - Book a seat (Requires Auth)
* `GET /api/reports/total-bookings` - Fetch total bookings (Admin Only)
* `GET /api/reports/movie-summary` - Fetch movie-wise bookings (Admin Only)
* `GET /api/reports/my-history` - Fetch authenticated user's bookings

## Developer Notes

* The Alembic migrations are set to automatically run (`alembic upgrade head`) when the backend container starts. 
* To test the Admin functionalities (e.g. creating a movie or viewing reports), check the "Register as Admin" checkbox when registering for a new account.
* Simulated email notifications are printed in the `ticketbridge-worker` logs.

Enjoy your seamless movie booking experience! 🍿
