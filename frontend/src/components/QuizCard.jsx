import React, { useState } from 'react';

export default function QuizCard({ question, index }) {
  const [showExplanation, setShowExplanation] = useState(false);
  if (!question) return null;

  // Set colors based on difficulty level
  const diffColor = {
    Easy: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Hard: 'bg-red-100 text-red-700'
  }[question.difficulty] || 'bg-gray-100 text-gray-600';

  return (
    <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-md mb-6">
      <div className="flex justify-between items-start mb-4">
        <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
          {index + 1}
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${diffColor}`}>
          {question.difficulty}
        </span>
      </div>

      <h4 className="text-xl font-bold text-gray-800 mb-6">{question.question}</h4>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        {question.options?.map((opt, i) => (
          <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 font-medium">
            <span className="text-indigo-400 font-black mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-dashed border-gray-200">
        <button 
          onClick={() => setShowExplanation(!showExplanation)}
          className="text-indigo-600 font-bold text-sm hover:underline"
        >
          {showExplanation ? "Hide Answer" : "View Correct Answer & Explanation"}
        </button>
        
        {showExplanation && (
          <div className="mt-4 p-3 bg-indigo-50 rounded-xl">
            <p className="text-green-600 font-black text-sm mb-1">✓ Correct Answer: {question.answer}</p>
            <p className="text-gray-600 text-sm italic">
              <strong>Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}