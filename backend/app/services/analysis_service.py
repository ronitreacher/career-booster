from app.models.skill import AnalysisResult, SkillGap, LearningPath, ProjectIdea
from app.core.config import settings
from typing import List
import io
import json

# Import the new libraries
import openai
from pypdf import PdfReader
from docx import Document

# Initialize the OpenAI client
# The API key is automatically read from the OPENAI_API_KEY environment variable
try:
    client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
except Exception as e:
    print(f"Error initializing OpenAI client: {e}")
    client = None

def extract_text_from_pdf(file_content: bytes) -> str:
    """Extracts text from a PDF file's content."""
    text = ""
    try:
        reader = PdfReader(io.BytesIO(file_content))
        for page in reader.pages:
            text += page.extract_text() or ""
    except Exception as e:
        print(f"Error reading PDF: {e}")
    return text

def extract_text_from_docx(file_content: bytes) -> str:
    """Extracts text from a DOCX file's content."""
    text = ""
    try:
        doc = Document(io.BytesIO(file_content))
        for para in doc.paragraphs:
            text += para.text + "\n"
    except Exception as e:
        print(f"Error reading DOCX: {e}")
    return text

def parse_resume_with_openai(text: str) -> List[str]:
    """Uses OpenAI GPT to extract skills from resume text."""
    if not client or "default_key" in settings.OPENAI_API_KEY:
        print("OpenAI client not configured or using default key. Returning dummy data.")
        return ["Python (from dummy)", "SQL (from dummy)"]

    prompt = f"""
    From the following resume text, extract all technical skills, programming languages, and tools.
    Return the result as a single, flat JSON array of strings. For example: ["Python", "React", "AWS", "SQL"].
    Do not include soft skills.

    Resume Text:
    ---
    {text}
    ---
    """

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are an expert resume analyst."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.0,
        )
        # The response content is a JSON string, so we need to parse it
        skills_str = response.choices[0].message.content
        skills_list = json.loads(skills_str)
        print(f"Successfully extracted skills via OpenAI: {skills_list}")
        return skills_list
    except Exception as e:
        print(f"An error occurred with OpenAI API: {e}")
        return []


def parse_resume_file(file_content: bytes, content_type: str) -> List[str]:
    """
    Orchestrates the text extraction and parsing of a resume file.
    """
    print(f"Parsing file of type: {content_type}")
    text = ""
    if content_type == "application/pdf":
        text = extract_text_from_pdf(file_content)
    elif content_type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        text = extract_text_from_docx(file_content)
    else:
        print("Unsupported file type")
        return []

    if not text.strip():
        print("Could not extract any text from the document.")
        return []

    return parse_resume_with_openai(text)


def generate_career_roadmap(current_skills: List[str], career_goal: str) -> AnalysisResult:
    """
    Uses OpenAI GPT to generate a personalized skill gap analysis and learning roadmap.
    """
    if not client or "default_key" in settings.OPENAI_API_KEY:
        print("OpenAI client not configured. Returning dummy roadmap.")
        # Return the old dummy data if OpenAI isn't set up
        return AnalysisResult(
            skill_gap=SkillGap(missing_skills=["Deep Learning"], weak_skills=["Machine Learning"]),
            learning_path=[LearningPath(course="ML Specialization", platform="Udemy")],
            project_ideas=[ProjectIdea(title="Sentiment Analysis", description="...")]
        )

    # A detailed prompt that instructs the AI on its role and the desired JSON output format.
    prompt = f"""
    Act as an expert career advisor. Based on the user's current skills and their stated career goal, please perform a detailed analysis.

    User's Current Skills: {json.dumps(current_skills)}
    User's Career Goal: "{career_goal}"

    Your task is to provide a structured career roadmap. Please respond ONLY with a valid JSON object that follows this exact structure:
    {{
      "skill_gap": {{
        "missing_skills": ["<list of skills the user is missing for the target role>"],
        "weak_skills": ["<list of skills from the user's list that need improvement for the target role>"]
      }},
      "learning_path": [
        {{
          "course": "<Specific name of a relevant online course or certification>",
          "platform": "<e.g., Coursera, Udemy, Pluralsight, or official documentation>"
        }}
      ],
      "project_ideas": [
        {{
          "title": "<A practical project title to build missing skills>",
          "description": "<A brief, one-sentence description of the project>"
        }}
      ]
    }}
    """

    print("Generating career roadmap with OpenAI...")
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo-1106",  # Use a model that is good with JSON format
            response_format={"type": "json_object"}, # Enforce JSON output
            messages=[
                {"role": "system", "content": "You are a career advisory assistant that provides responses in JSON format."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.3,
        )

        response_text = response.choices[0].message.content
        result = json.loads(response_text)

        # Create Pydantic model instances from the received JSON
        return AnalysisResult(
            skill_gap=SkillGap(**result.get("skill_gap", {})),
            learning_path=[LearningPath(**lp) for lp in result.get("learning_path", [])],
            project_ideas=[ProjectIdea(**pi) for pi in result.get("project_ideas", [])]
        )

    except Exception as e:
        print(f"An error occurred calling OpenAI for roadmap generation: {e}")
        # Return a fallback error message if the API call fails
        return AnalysisResult(
            skill_gap=SkillGap(missing_skills=["Error generating plan"], weak_skills=[]),
            learning_path=[],
            project_ideas=[]
        )


