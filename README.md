# Wikipedia AI Quiz Generator

### Setup Instructions
1. **Backend**: 
   - `cd backend`
   - `pip install -r requirements.txt`
   - Create `.env` with your Gemini API Key.
   - Run `uvicorn main:app --reload`.
2. **Frontend**:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

### API Endpoints
- `POST /generate`: Scrapes Wikipedia and returns a generated quiz.
- `GET /history`: Returns list of all quizzes stored in PostgreSQL.