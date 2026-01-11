import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

load_dotenv()

# Render provides 'DATABASE_URL'. Locally, we use the string below.
# Replace 'sharon' with your actual local Postgres password if testing locally.
raw_url = os.getenv("DATABASE_URL", "postgresql://postgres:sharon@localhost:5432/quiz_db")

# Fix: SQLAlchemy requires 'postgresql://' but many hosts provide 'postgres://'
if raw_url.startswith("postgres://"):
    raw_url = raw_url.replace("postgres://", "postgresql://", 1)

engine = create_engine(raw_url)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()