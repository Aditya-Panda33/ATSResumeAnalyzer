# ATS Resume Analyzer

A full-stack Web Application that utilizes the Google Gemini API to analyze, score, and provide actionable feedback on resumes (PDF/DOCX) against a target job description. Designed with a stunning dark-mode glassmorphism UI.

## Features
- **Dynamic Scoring**: Get an ATS Score out of 100 based on your experience level and target job role.
- **Detailed Feedback**: Discover missing sections, weak bullet points, and exact skill/keyword gaps.
- **Format Agnostic**: Upload either `.pdf` or `.docx` files seamlessly.
- **Beautiful UI**: Modern, responsive interface built with React and interactive charts.
- **AI-Powered**: Uses Google's ultra-fast `gemini-2.5-flash` model for precision parsing and recruiter-style feedback.

## Architecture
- **Frontend**: React (Vite), pure modern CSS (Glassmorphism), Chart.js
- **Backend**: Python (FastAPI), Google GenAI SDK, PyPDF2, python-docx

## Prerequisites
- Node.js (v18+)
- Python 3.9+
- A [Google Gemini API Key](https://aistudio.google.com/)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ats-resume-analyzer.git
cd ats-resume-analyzer
```

### 2. Set up the Environment
We have provided convenient batch scripts for Windows to set everything up instantly.

**Backend Setup:**
1. Open the `backend` folder.
2. Create a `.env` file from the example or simply ensure it has:
   ```env
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"
   ```
3. Double-click the `start_backend.bat` script in the root folder. This will:
   - Create a Python virtual environment.
   - Install all required backend dependencies (`fastapi`, `google-genai`, etc.).
   - Start the FastAPI server on `http://127.0.0.1:8000`.

**Frontend Setup:**
1. Double-click the `start_frontend.bat` script in the root folder. This will:
   - Install React dependencies via `npm install`.
   - Start the Vite development server on `http://localhost:5173`.

### 3. Usage
- Navigate to `http://localhost:5173` in your browser.
- Select whether you are a Fresher or Experienced.
- Input the Target Job Role (e.g., "Software Engineer").
- Upload your resume and click **Analyze**.

## Troubleshooting
- **404 Model Not Found / API Errors**: Ensure you are using a valid Gemini API key and that the `google-genai` library is installed. Run the `test_models.bat` script to see which models your API key has access to.

## License
MIT License
