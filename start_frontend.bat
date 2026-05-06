@echo off
echo ==========================================
echo Starting ATS Resume Analyzer Frontend
echo ==========================================

cd frontend

echo Installing dependencies (this may take a minute if it's the first time)...
call npm install

echo Starting Vite React App...
call npm run dev

pause
