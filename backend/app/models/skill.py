from pydantic import BaseModel
from typing import List, Optional

class SkillGap(BaseModel):
    missing_skills: List[str]
    weak_skills: List[str]

class LearningPath(BaseModel):
    course: str
    platform: str

class ProjectIdea(BaseModel):
    title: str
    description: str

class AnalysisResult(BaseModel):
    skill_gap: SkillGap
    learning_path: List[LearningPath]
    project_ideas: List[ProjectIdea]

class CareerGoalRequest(BaseModel):
    current_skills: List[str]
    career_goal: str
