from fastapi import APIRouter, HTTPException
from app.models.skill import AnalysisResult, CareerGoalRequest
from app.services import analysis_service

router = APIRouter()

@router.post("/generate-roadmap", response_model=AnalysisResult)
async def get_career_roadmap(request: CareerGoalRequest):
    """
    Performs skill gap analysis and generates a personalized learning roadmap.
    """
    try:
        result = analysis_service.generate_career_roadmap(
            current_skills=request.current_skills,
            career_goal=request.career_goal
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate roadmap: {str(e)}")
