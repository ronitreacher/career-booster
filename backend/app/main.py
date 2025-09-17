from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import resume, roadmap

app = FastAPI(title="AI Skill Mapper API")

# Configure CORS to allow the frontend to communicate with the backend
origins = [
    "http://localhost:3000",  # Your React frontend
    "http://localhost:8000",
    "https://skill-mapper-frontend-237513982220.us-central1.run.app",
    "http://35.225.57.110",  # Example IP, replace with your frontend's IP if needed
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(resume.router, prefix="/api/v1", tags=["Resume"])
app.include_router(roadmap.router, prefix="/api/v1", tags=["Roadmap"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Skill Mapper API"}
