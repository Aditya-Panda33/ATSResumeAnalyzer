import os
import json
from google import genai

def get_client():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key or api_key == "YOUR_GEMINI_API_KEY_HERE":
        raise ValueError("Gemini API Key is not set or is invalid.")
    return genai.Client(api_key=api_key)

def analyze_resume(extracted_text: str, experience_level: str, years_of_experience: int, job_role: str) -> dict:
    client = get_client()
    
    # Using the latest model
    model_name = 'gemini-2.5-flash'
    
    prompt = f"""
    You are an expert ATS (Applicant Tracking System) and professional technical recruiter. 
    Evaluate the following resume text against the target job role: '{job_role}'.
    The candidate is applying as: {experience_level} {f"with {years_of_experience} years of experience" if years_of_experience else ""}.
    
    Resume Text:
    ---
    {extracted_text}
    ---
    
    Perform a deep analysis and return ONLY a valid JSON object with the following structure. Do not include Markdown blocks (```json) or any other text.
    
    {{
        "ats_score": <int between 0 and 100>,
        "score_breakdown": {{
            "skills_match": <int 0-100>,
            "experience_quality": <int 0-100>,
            "resume_structure": <int 0-100>,
            "keyword_optimization": <int 0-100>,
            "readability": <int 0-100>
        }},
        "extracted_data": {{
            "skills": ["<skill1>", "<skill2>"],
            "education": ["<degree1>", "<degree2>"],
            "experience": ["<role1>", "<role2>"],
            "projects": ["<proj1>", "<proj2>"],
            "certifications": ["<cert1>", "<cert2>"],
            "keywords": ["<kw1>", "<kw2>"]
        }},
        "feedback": {{
            "missing_sections": ["<section1>"],
            "weak_bullets": ["<bullet_text1>"],
            "skill_gaps": ["<missing_skill1>"],
            "keyword_gaps": ["<missing_keyword1>"]
        }},
        "actionable_suggestions": [
            "<suggestion1>",
            "<suggestion2>"
        ]
    }}
    
    Evaluation guidelines:
    - If Fresher: Focus heavily on projects, skills, internships, certifications.
    - If Experienced: Focus heavily on work experience, achievements, impact metrics, leadership, career progression.
    - Be strict but fair with the ATS score.
    """

    try:
        response = client.models.generate_content(
            model=model_name,
            contents=prompt,
        )
        response_text = response.text.strip()
        
        # Clean up possible markdown code block artifacts
        if response_text.startswith("```json"):
            response_text = response_text[7:]
        if response_text.endswith("```"):
            response_text = response_text[:-3]
            
        result_json = json.loads(response_text)
        return result_json
    except Exception as e:
        raise Exception(f"Gemini API Error or JSON parsing failed: {str(e)}\nResponse was: {response.text if 'response' in locals() else 'None'}")
