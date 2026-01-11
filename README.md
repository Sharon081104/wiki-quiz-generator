📚 Wiki-Quiz AI
Turn any Wikipedia article into a personalized micro-learning quiz powered by AI. Paste a URL → get instant multiple-choice questions, summaries, and a history of what you've learned. Perfect for rapid knowledge acquisition.
🔗 Live Demo: https://visionary-parfait-392a46.netlify.app

🧠 Core Idea
Wikipedia contains infinite knowledge — this app turns it into something you can actually retain. Instead of passively reading, you actively test yourself.

🛠 Tech Stack
Frontend
React (Vite)
Axios
Tailwind CSS
Netlify Hosting

Backend
FastAPI
PostgreSQL + SQLAlchemy
Gemini AI (LLM)
BeautifulSoup4 (Scraping)
Render Hosting



✨ Features


URL-based Scraping → Extract structured knowledge from Wikipedia instantly


LLM-generated MCQs → Gemini creates contextually relevant quiz questions


Study Summaries → AI highlights the essentials


History Persistence → Track past quizzes & retake them later


Cloud-Deployed → Fully working end-to-end system


Answer Feedback (optional future extension)



📸 Screenshots

Replace placeholders with actual images



Landing + Input



Generated Quiz View


<img width="1503" height="678" alt="image" src="https://github.com/user-attachments/assets/2aad64d2-b1e7-468d-86e6-cd8c440ff815" />
<img width="1551" height="903" alt="image" src="https://github.com/user-attachments/assets/d5e137e6-90df-4612-adeb-6f4a71493619" />


<img width="1704" height="953" alt="Screenshot 2026-01-11 162215" src="https://github.com/user-attachments/assets/fa6c767f-c19a-4dcb-9cc1-8d0f0a238a90" />




Backend Logs (Render)

<img width="1242" height="851" alt="image" src="https://github.com/user-attachments/assets/09c39ff9-f937-40a3-a15a-b0ef4e326d07" />



🚀 Local Development
Prerequisites
✔ Node.js
✔ Python 3.10+
✔ PostgreSQL (local or cloud)

Backend Setup
git clone https://github.com/your-username/wiki-quiz.git
cd wiki-quiz/backend

python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

pip install -r requirements.txt

Create .env:
DATABASE_URL=postgresql://user:password@localhost/quiz_db
GEMINI_API_KEY=your_google_api_key_here

Run:
uvicorn main:app --reload

API runs at:

http://127.0.0.1:8000


Frontend Setup
cd wiki-quiz/frontend
npm install
npm run dev

If running locally, point your Axios base URL to:

http://localhost:8000


🔗 API Routes
MethodEndpointPurposePOST/generate-quizScrape → AI questions → save to DBGET/historyReturn quiz historyGET/Health check

🤝 Contributing


Fork


Create feature branch: git checkout -b feature/cool


Commit: git commit -m "Adds cool thing"


Push: git push origin feature/cool


Open PR 🎉



📄 License
MIT — Open-source and open-to-improve.

