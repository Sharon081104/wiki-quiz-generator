import React, { useState } from 'react';

const QuizMode = ({ data }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswerClick = (option) => {
    if (selectedAnswer !== null) return; // Prevent multiple clicks

    const correct = option === data[currentQuestion].answer;
    setSelectedAnswer(option);
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 1);
    }

    // Wait 1.5 seconds so user can see the feedback/explanation
    setTimeout(() => {
      if (currentQuestion + 1 < data.length) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResults(true);
      }
    }, 1500);
  };

  if (showResults) {
    return (
      <div className="results-card" style={{textAlign: 'center', padding: '40px'}}>
        <div className="trophy-icon">🏆</div>
        <h2>Quiz Complete!</h2>
        <p style={{fontSize: '24px'}}>Score: <strong>{score} / {data.length}</strong></p>
        <button className="retry-btn" onClick={() => window.location.reload()}>Generate New Quiz</button>
      </div>
    );
  }

  const q = data[currentQuestion];

  return (
    <div className="quiz-card">
      {/* Progress Bar */}
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${((currentQuestion + 1) / data.length) * 100}%` }}
        ></div>
      </div>

      <p className="question-count">Question {currentQuestion + 1} of {data.length}</p>
      <h3 className="question-text">{q.question}</h3>

      <div className="options-list">
        {q.options.map((option, index) => {
          // Logic for button styling
          let buttonClass = "option-button";
          if (selectedAnswer === option) {
            buttonClass += isCorrect ? " correct" : " incorrect";
          }
          if (selectedAnswer !== null && option === q.answer) {
            buttonClass += " correct"; // Highlight the right answer if user was wrong
          }

          return (
            <button 
              key={index}
              onClick={() => handleAnswerClick(option)}
              className={buttonClass}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          );
        })}
      </div>

      {selectedAnswer !== null && (
        <div className="explanation-box">
          <strong>{isCorrect ? "✅ Correct!" : "❌ Incorrect"}</strong>
          <p>{q.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuizMode;