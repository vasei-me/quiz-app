@echo off
REM Install Backend Dependencies
echo Installing Backend Dependencies...
cd /d e:\project\quiz-app\backend
call npm install

echo.
echo Backend installation complete!
echo.
echo Now you can run:
echo   cd e:\project\quiz-app\backend
echo   npm run dev
echo.
pause
