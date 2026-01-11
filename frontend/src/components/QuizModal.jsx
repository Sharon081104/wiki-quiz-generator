import React from 'react';
import QuizCard from './QuizCard';

export default function QuizModal({ quiz, isOpen, onClose }) {
  if (!isOpen || !quiz) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-slate-50 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl border border-white">
        <div className="sticky top-0 bg-white/80 backdrop-blur-md p-6 border-b border-slate-200 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black text-slate-800 truncate pr-4">{quiz.title}</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-600 transition-all font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-8 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <h3 className="text-sm font-black text-indigo-500 uppercase mb-2">Summary</h3>
            <p className="text-slate-600 leading-relaxed">{quiz.summary}</p>
          </div>

          <div className="space-y-6">
            {quiz.quiz_data?.map((q, i) => (
              <QuizCard key={i} question={q} index={i} />
            ))}
          </div>

          {quiz.related_topics && (
            <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
              <h3 className="text-sm font-black text-indigo-900 uppercase mb-4">Suggested Reading</h3>
              <div className="flex flex-wrap gap-2">
                {quiz.related_topics.map((topic, i) => (
                  <span key={i} className="px-4 py-2 bg-white text-indigo-600 rounded-xl text-xs font-bold shadow-sm">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}