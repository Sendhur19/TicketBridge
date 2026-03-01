@echo off
echo Starting TicketBridge Working Model...

:: Check for Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python is not installed or not in PATH.
    pause
    exit /b
)

:: Check for Node
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed or not in PATH.
    pause
    exit /b
)

echo.
echo [1/3] Starting Backend (FastAPI)...
start "TicketBridge-Backend" cmd /c "cd /d %~dp0backend && uvicorn app.main:app --host 0.0.0.0 --port 8000"

echo [2/3] Starting Frontend (React)...
start "TicketBridge-Frontend" cmd /c "cd /d %~dp0frontend_TB && npm run dev"

echo [3/3] Starting Background Worker (Celery)...
start "TicketBridge-Worker" cmd /c "cd /d %~dp0backend && celery -A app.workers.tasks.celery_app worker --loglevel=info"

echo.
echo All services are starting!
echo Please wait a few seconds and then visit: http://localhost:5173
echo.
pause
