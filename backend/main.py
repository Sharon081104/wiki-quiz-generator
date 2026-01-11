from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
import models, database, scraper, llm_service

# Initialize database tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

# Configure CORS for your React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",                    
        "https://visionary-parfait-392a46.netlify.app" 
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuizRequest(BaseModel): 
    url: str

# --- GET HISTORY ROUTE --
# Fixes the 404 error seen in your console
@app.post("/generate-quiz")
async def create_quiz(request: QuizRequest, db: Session = Depends(database.get_db)):
    url = request.url
    
    # 1. Check cache
    existing = db.query(models.QuizRecord).filter(models.QuizRecord.url == url).first()
    if existing:
        return existing

    # 2. Scrape Wikipedia
    title, content = scraper.scrape_wikipedia(url)
    if not title:
        raise HTTPException(status_code=400, detail="Could not scrape Wikipedia URL")

    # 3. AI generation with protection
    try:
        ai_data = llm_service.generate_quiz_data(content)
    except Exception as e:
        error_msg = str(e)
        if "429" in error_msg or "RESOURCE_EXHAUSTED" in error_msg:
            raise HTTPException(
                status_code=429,
                detail="AI quota exceeded. Please try again later."
            )
        raise HTTPException(
            status_code=500,
            detail="AI failed to generate quiz content."
        )

    if not isinstance(ai_data, dict):
        raise HTTPException(
            status_code=500,
            detail="Invalid AI response format."
        )

    # 4. Save result
    new_record = models.QuizRecord(
        url=url,
        title=title,
        summary=ai_data.get("summary", "No summary available"),
        quiz_data=ai_data.get("quiz_data", []),
        related_topics=ai_data.get("related_topics", [])
    )

    db.add(new_record)
    db.commit()
    db.refresh(new_record)
    return new_record
