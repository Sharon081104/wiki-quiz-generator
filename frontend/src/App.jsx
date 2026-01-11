import React, { useState, useEffect } from 'react';
import axios from 'axios';
import QuizCard from "./components/QuizCard";
import HistoryTable from "./components/HistoryTable";
import QuizModal from "./components/QuizModal";
import QuizMode from './components/QuizMode';
function App() {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('generate');
  const [loading, setLoading] = useState(false);
  
  // Data State
  const [url, setUrl] = useState('');
  const [data, setData] = useState(null); // Current generated quiz
  const [history, setHistory] = useState([]); // List from database
  
  // Modal State
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. Fetch History from Backend
  const fetchHistory = async () => {
    try {
      const res = await axios.get('https://wiki-quiz-1-l2sh.onrender.com/history');
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  // Load history on initial mount
  useEffect(() => {
    fetchHistory();
  }, []);

  // 2. Handle Quiz Generation
  const handleGenerate = async () => {
    if (!url) return alert("Please enter a Wikipedia URL");
    
    setLoading(true);
    setData(null);
    try {
      const res = await axios.post('https://wiki-quiz-1-l2sh.onrender.com/generate-quiz', { url });
      setData(res.data);
      fetchHistory(); // Refresh history list so the new quiz shows up
    } catch (err) {
      console.error("Generation error:", err);
      alert("Failed to generate quiz. Check if AI limit is reached or server is down.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Handle Modal Logic
  const openDetails = (quiz) => {
    setSelectedQuiz(quiz);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      <div className="max-w-5xl mx-auto px-4 pt-10">
        
        {/* TOP NAVIGATION & LOGO */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black text-indigo-600 tracking-tight">WikiQuiz <span className="text-slate-300">AI</span></h1>
            <p className="text-slate-500 font-medium mt-1">Smart learning from any Wikipedia page.</p>
          </div>
          
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
            <button 
              className={`px-8 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'generate' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`} 
              onClick={() => setActiveTab('generate')}
            >
              Generate
            </button>
            <button 
              className={`px-8 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`} 
              onClick={() => { setActiveTab('history'); fetchHistory(); }}
            >
              History
            </button>
          </div>
        </header>

        {/* TAB 1: GENERATE QUIZ */}
        {activeTab === 'generate' && (
          <div className="space-y-10">
            {/* Input Section */}
            <div className="bg-white p-5 rounded-[2.5rem] shadow-xl border border-slate-200 flex flex-col md:flex-row gap-4">
              <input 
                type="text" 
                value={url} 
                onChange={(e) => setUrl(e.target.value)} 
                placeholder="Paste Wikipedia URL here..." 
                className="flex-1 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white p-4 rounded-2xl outline-none transition-all font-medium"
              />
              <button 
                onClick={handleGenerate} 
                disabled={loading}
                className={`px-10 py-4 rounded-2xl text-white font-black text-lg transition-all active:scale-95 shadow-lg ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200'}`}
              >
                {loading ? "Analyzing..." : "Generate Quiz"}
              </button>
            </div>

            {/* Result Display */}
            {data && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
                  <h2 className="text-3xl font-black mb-4 text-slate-800">{data.title}</h2>
                  <p className="text-slate-600 leading-relaxed text-lg">{data.summary}</p>
                </div>

                <div className="grid gap-6">
                  {data.quiz_data?.map((q, i) => (
                    <QuizCard key={i} question={q} index={i} />
                  ))}
                </div>

                {/* Related Topics (Wikipedia Links) */}
                {data.related_topics && (
                  <div className="bg-indigo-50 p-8 rounded-[2rem] border border-indigo-100">
                    <h3 className="text-xl font-black text-indigo-900 mb-6">🚀 Further Reading</h3>
                    <div className="flex flex-wrap gap-3">
                      {data.related_topics.map((topic, i) => (
                        <a 
                          key={i}
                          href={`https://en.wikipedia.org/wiki/${topic.replace(/\s+/g, '_')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-white text-indigo-600 rounded-2xl text-sm font-bold border border-indigo-200 hover:shadow-md transition-all"
                        >
                          {topic}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: HISTORY TABLE */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden animate-in fade-in duration-500">
             <HistoryTable 
               history={history} 
               onViewDetails={openDetails} 
             />
          </div>
        )}

        {/* SHARED MODAL COMPONENT */}
        <QuizModal 
          quiz={selectedQuiz} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
        

      </div>
    </div>
  );
}

export default App;