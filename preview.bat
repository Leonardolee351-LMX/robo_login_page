@echo off

REM Navigate to the project directory
cd /d "e:\light robotics - 面试\Create Interactive Login Flow"

REM Start the development server in a new command prompt window
REM The /k flag keeps the new window open after the command finishes
REM Vite will automatically find a free port if 5173 is in use
start "Vite Development Server" cmd /k "npm run dev -- --host 127.0.0.1 --port 5173"

REM Wait for the server to start (adjust this delay if needed)
timeout /t 5

REM Open the application in the default web browser
start "Interactive Login Flow Preview" "http://localhost:5173/"

REM Provide instructions to the user
echo.
echo --------------------------------------------------------------------------------
echo  Vite development server is running in a separate window.
echo  Please keep that window open to maintain the preview.
echo  If the browser shows a blank page, check the server window for the correct URL (e.g., http://localhost:5174/).
echo  To stop the server, close the "Vite Development Server" command prompt window.
echo --------------------------------------------------------------------------------
pause
