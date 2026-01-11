from sqlalchemy import Column, Integer, String, JSON, DateTime
from database import Base
import datetime

class QuizRecord(Base):
    __tablename__ = "quizzes"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String, unique=True, index=True)
    title = Column(String)
    summary = Column(String)
    # JSON type allows us to save the 'quiz_data' list directly
    quiz_data = Column(JSON) 
    related_topics = Column(JSON)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)