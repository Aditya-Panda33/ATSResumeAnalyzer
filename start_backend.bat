@echo off
echo ==========================================
echo Starting ATS Resume Analyzer Backend
echo ==========================================

cd backend

echo Checking for virtual environment...
IF NOT EXIST venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing dependencies...
pip install -r requirements.txt

echo Starting FastAPI Server...
uvicorn main:app --reload

pause
