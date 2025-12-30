import React, { useState } from 'react';
import { Award, CheckCircle, XCircle, RefreshCcw } from 'lucide-react';

const questions = [
  {
    id: 1,
    text: "Which is faster to read from?",
    options: ["Database (HDD/SSD)", "Cache (RAM)", "They are the same"],
    correct: 1
  },
  {
    id: 2,
    text: "In the LRU eviction policy, which item is removed when the cache is full?",
    options: ["The random item", "The most recently used item", "The least recently used item"],
    correct: 2
  },
  {
    id: 3,
    text: "Which write strategy creates a risk of data loss if the server crashes?",
    options: ["Write-Through", "Write-Back", "Read-Through"],
    correct: 1
  }
];

const Tab6Quiz: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (qIndex: number, optionIndex: number) => {
    if (showResults) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[qIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((acc, ans, idx) => ans === questions[idx].correct ? acc + 1 : acc, 0);
  };

  const resetQuiz = () => {
    setSelectedAnswers(new Array(questions.length).fill(-1));
    setShowResults(false);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-3">
          <Award className="text-emerald-400" />
          Knowledge Check
        </h2>
        <p className="text-slate-300">
          Test your understanding of caching concepts.
        </p>
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => (
          <div key={q.id} className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
            <h3 className="text-lg font-bold text-white mb-4">{qIdx + 1}. {q.text}</h3>
            <div className="space-y-2">
              {q.options.map((option, oIdx) => {
                const isSelected = selectedAnswers[qIdx] === oIdx;
                const isCorrect = q.correct === oIdx;
                
                let btnClass = "w-full text-left p-3 rounded-lg border transition-all ";
                
                if (showResults) {
                  if (isCorrect) btnClass += "bg-emerald-500/20 border-emerald-500 text-emerald-300";
                  else if (isSelected && !isCorrect) btnClass += "bg-red-500/20 border-red-500 text-red-300";
                  else btnClass += "border-slate-700 opacity-50";
                } else {
                  if (isSelected) btnClass += "bg-blue-600 border-blue-500 text-white";
                  else btnClass += "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750";
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelect(qIdx, oIdx)}
                    className={btnClass}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showResults && isCorrect && <CheckCircle size={18} className="text-emerald-500" />}
                      {showResults && isSelected && !isCorrect && <XCircle size={18} className="text-red-500" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!showResults ? (
        <button
          onClick={() => setShowResults(true)}
          disabled={selectedAnswers.includes(-1)}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-bold shadow-lg transition-all"
        >
          Check Answers
        </button>
      ) : (
        <div className="bg-slate-800 border border-slate-600 p-6 rounded-xl text-center space-y-4 animate-fade-in">
          <div className="text-4xl font-extrabold text-white">
            Score: <span className="text-emerald-400">{calculateScore()}</span> / {questions.length}
          </div>
          <p className="text-slate-400">
            {calculateScore() === 3 ? "Perfect! You're a caching expert." : "Good try! Review the tabs to improve your score."}
          </p>
          <button
            onClick={resetQuiz}
            className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold flex items-center gap-2 mx-auto"
          >
            <RefreshCcw size={16} /> Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Tab6Quiz;