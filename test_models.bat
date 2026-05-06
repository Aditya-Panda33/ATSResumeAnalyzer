@echo off
echo ==========================================
echo Testing Available Gemini Models
echo ==========================================

cd backend
call venv\Scripts\activate.bat
python test_models.py

pause
