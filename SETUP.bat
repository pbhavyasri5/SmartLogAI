@echo off
REM ==========================================
REM SmartLog AI - Complete Setup & Debug
REM ==========================================
REM This script handles:
REM 1. Install/verify Python
REM 2. Install backend dependencies
REM 3. Verify Flask-CORS installation
REM 4. Check port availability
REM 5. Provide startup instructions

setlocal enabledelayedexpansion

echo.
echo ============================================
echo   SmartLog AI - Setup & Verification
echo ============================================
echo.

REM Check Python
echo [1/5] Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo   ✗ Python not found! Please install Python 3.8+
    echo   Download from: https://www.python.org/downloads/
    pause
    exit /b 1
)
python --version
echo   ✓ Python found
echo.

REM Install dependencies
echo [2/5] Installing backend dependencies...
echo   Running: pip install -r requirements.txt
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo   ✗ Failed to install dependencies
    pause
    exit /b 1
)
echo   ✓ Dependencies installed
echo.

REM Verify Flask-CORS
echo [3/5] Verifying Flask-CORS installation...
python -c "import flask_cors; print('   ✓ Flask-CORS installed')" 2>nul
if %errorlevel% neq 0 (
    echo   ✗ Flask-CORS not found, installing manually...
    pip install Flask-CORS==4.0.0
)
echo.

REM Check port availability
echo [4/5] Checking port availability...
netstat -ano | findstr ":5000 " >nul
if %errorlevel% equ 0 (
    echo   ⚠ Port 5000 is already in use!
    echo   Kill the process using port 5000, or:
    echo   - Edit app.py and change port=5000 to port=8000
    echo   - Update Frontend API URL in: smartlog-frontend/src/services/api.js
) else (
    echo   ✓ Port 5000 is available
)
echo.

REM Node.js check
echo [5/5] Checking Node.js installation...
where node >nul
if %errorlevel% equ 0 (
    node --version
    echo   ✓ Node.js found
) else (
    echo   ⚠ Node.js not found
    echo   Frontend won't work without Node.js
    echo   Download from: https://nodejs.org/
)
echo.

echo ============================================
echo   Setup Complete!
echo ============================================
echo.
echo Next Steps:
echo.
echo [TERMINAL 1] Start Backend:
echo   python app.py
echo.
echo [TERMINAL 2] Start Frontend:
echo   cd smartlog-frontend
echo   npm start
echo.
echo [BROWSER] Open http://localhost:3000
echo.
echo Troubleshooting:
echo - If backend fails to start, check SETUP_GUIDE.md
echo - If frontend won't load data, check browser console (F12)
echo - Look for [API] messages for debugging
echo.
pause
