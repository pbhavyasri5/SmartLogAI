@echo off
REM SmartLog AI - Quick Start & Troubleshooting Guide

echo 🔧 SmartLog AI - Backend Setup
echo ======================================

REM Check Python
echo ✓ Checking Python installation...
python --version

REM Install dependencies  
echo ✓ Installing backend dependencies...
pip install -r requirements.txt

echo.
echo 🚀 Starting Backend Server...
echo ======================================
echo Backend will run on: http://localhost:5000
echo API Documentation:
echo   - GET  http://localhost:5000/api/health          ^(Health check^)
echo   - POST http://localhost:5000/api/analyze         ^(Upload ^& analyze log file^)
echo   - GET  http://localhost:5000/api/dashboard       ^(Dashboard summary^)
echo   - GET  http://localhost:5000/api/analysis/results ^(IP analysis table^)
echo   - GET  http://localhost:5000/api/threats/insights ^(Detected threats^)
echo   - GET  http://localhost:5000/api/visualizations/data ^(Chart data^)
echo.
echo Starting server...
python app.py
pause
