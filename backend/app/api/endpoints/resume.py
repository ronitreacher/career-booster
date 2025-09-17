from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
from app.services import analysis_service

router = APIRouter()

@router.post("/parse-resume", response_model=List[str])
async def parse_resume(file: UploadFile = File(...)):
    """
    Accepts a resume file (PDF or DOCX), extracts text, and returns a list of skills.
    """
    content = await file.read()
    
    # Pass both content and content_type to the service
    extracted_skills = analysis_service.parse_resume_file(content, file.content_type)
    
    if not extracted_skills:
        # Optionally, you can return an error if no skills were found
        # raise HTTPException(status_code=404, detail="Could not extract any skills from the resume.")
        return []

    return extracted_skills

