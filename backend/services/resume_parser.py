import io
import PyPDF2
from docx import Document

def extract_text_from_file(file_bytes: bytes, filename: str) -> str:
    """Extracts text from a PDF or DOCX file."""
    text = ""
    
    if filename.lower().endswith('.pdf'):
        try:
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
            for page in pdf_reader.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
        except Exception as e:
            raise Exception(f"Error reading PDF: {str(e)}")
            
    elif filename.lower().endswith('.docx'):
        try:
            doc = Document(io.BytesIO(file_bytes))
            for para in doc.paragraphs:
                text += para.text + "\n"
        except Exception as e:
            raise Exception(f"Error reading DOCX: {str(e)}")
            
    else:
        raise ValueError("Unsupported file format. Please upload PDF or DOCX.")
        
    return text
