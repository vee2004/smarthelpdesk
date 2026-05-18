@echo off
echo ============================================
echo   SmartHelpdesk Frontend - Quick Start
echo ============================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting React development server...
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend should be running at: http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start
