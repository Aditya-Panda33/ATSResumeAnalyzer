from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from dotenv import load_dotenv
import os

from services.resume_parser import extract_text_from_file
from services.gemini_service import analyze_resume

load_dotenv()

app = FastAPI(title="ATS Resume Analyzer API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "ATS Resume Analyzer API is running"}

@app.post("/analyze")
async def analyze_endpoint(
    resume: UploadFile = File(...),
    experience_level: str = Form(...),
    years_of_experience: Optional[int] = Form(None),
    job_role: str = Form(...)
):
    if not resume.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported.")
    
    # 1. Read file content
    file_bytes = await resume.read()
    filename = resume.filename

    # 2. Extract text
    try:
        extracted_text = extract_text_from_file(file_bytes, filename)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to extract text from file: {str(e)}")

    if not extracted_text.strip():
        raise HTTPException(status_code=400, detail="Could not extract any text from the document.")

    # 3. Analyze with Gemini
    try:
        analysis_result = analyze_resume(
            extracted_text, 
            experience_level, 
            years_of_experience, 
            job_role
        )
        return analysis_result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze resume with AI: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
