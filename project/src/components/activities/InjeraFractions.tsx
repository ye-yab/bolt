import React, { useState } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';

interface InjeraFractionsProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
  onQuizSelect: (subjectId: string) => void;
}

export const InjeraFractions: React.FC<InjeraFractionsProps> = ({
  isHighContrast,
  isTTSEnabled,
  onQuizSelect
}) => {
  const [selectedFraction, setSelectedFraction] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const handleFractionClick = (fraction: number) => {
    setSelectedFraction(fraction);
    const isCorrect = fraction === 0.5; // Correct answer is 1/2
    setCorrectAnswer(isCorrect);
    setShowFeedback(true);
    
    if (isCorrect) {
      speakText('Gobez! Excellent work!');
      setLessonCompleted(true);
    } else {
      speakText('Try again!');
    }
    
    setTimeout(() => setShowFeedback(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Instructions */}
      <div className={`${cardColor} rounded-2xl p-4 sm:p-6 border-2 shadow-lg mb-4 sm:mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-lg sm:text-xl lg:text-2xl font-bold ${textColor} font-abyssinica`}>
            እንጀራውን ይከፋፍሉ (Divide the Injera)
          </h2>
          <button
            onClick={() => speakText('Divide the injera into equal parts. What fraction is shown?')}
            className="p-1.5 sm:p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors flex-shrink-0"
          >
            <SpeakerIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <p className={`text-sm sm:text-base lg:text-lg ${textColor} opacity-80`}>
          What fraction of the injera is highlighted?
        </p>
      </div>

      {/* Injera Visual */}
      <div className={`${cardColor} rounded-2xl p-4 sm:p-6 lg:p-8 border-2 shadow-lg mb-4 sm:mb-6`}>
        <div className="flex justify-center">
          <div className="relative">
            <svg width="250" height="250" viewBox="0 0 300 300" className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              {/* Injera base */}
              <circle
                cx="150"
                cy="150"
                r="140"
                fill="#D4A574"
                stroke="#8B4513"
                strokeWidth="4"
              />
              
              {/* Injera texture */}
              <circle cx="120" cy="120" r="8" fill="#B8936A" />
              <circle cx="180" cy="110" r="6" fill="#B8936A" />
              <circle cx="160" cy="180" r="7" fill="#B8936A" />
              <circle cx="100" cy="170" r="5" fill="#B8936A" />
              <circle cx="200" cy="160" r="9" fill="#B8936A" />
              
              {/* Division line */}
              <line
                x1="150"
                y1="10"
                x2="150"
                y2="290"
                stroke="#8B4513"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
              
              {/* Highlighted half */}
              <path
                d="M 150 10 A 140 140 0 0 1 150 290 Z"
                fill="rgba(34, 197, 94, 0.5)"
                stroke="#22C55E"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
        {[
          { value: 0.25, label: '1/4', amharic: 'አንድ አራተኛ' },
          { value: 0.5, label: '1/2', amharic: 'አንድ ሁለተኛ' },
          { value: 0.75, label: '3/4', amharic: 'ሶስት አራተኛ' },
          { value: 1, label: '1', amharic: 'አንድ ሙሉ' }
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => handleFractionClick(option.value)}
            className={`${cardColor} rounded-xl p-3 sm:p-4 lg:p-6 border-2 hover:scale-105 transition-all duration-300 shadow-lg ${
              selectedFraction === option.value ? 'ring-4 ring-green-500' : ''
            }`}
          >
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600 mb-1 sm:mb-2">
                {option.label}
              </div>
              <p className={`text-xs sm:text-sm ${textColor} font-abyssinica`}>
                {option.amharic}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Feedback */}
      {showFeedback && (
        <div className={`${cardColor} rounded-2xl p-4 sm:p-6 border-2 shadow-lg ${
          correctAnswer ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
        }`}>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">
              {correctAnswer ? '🎉' : '🤔'}
            </div>
            <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold ${correctAnswer ? 'text-green-600' : 'text-red-600'} mb-2 font-abyssinica`}>
              {correctAnswer ? 'ጎበዝ! (Gobez!)' : 'እንደገና ይሞክሩ (Try Again)'}
            </h3>
            <p className={`text-sm sm:text-base lg:text-lg ${textColor}`}>
              {correctAnswer 
                ? 'Excellent! You identified the fraction correctly!'
                : 'Look carefully at how much of the injera is highlighted.'
              }
            </p>
          </div>
        </div>
      )}

      {/* Quiz Option */}
      {lessonCompleted && (
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica mb-4`}>
              ፈተና ይውሰዱ! (Take a Quiz!)
            </h3>
            <p className={`text-lg ${textColor} opacity-80 mb-6`}>
              Great job completing the lesson! Now test your knowledge with a mathematics quiz.
            </p>
            <button
              onClick={() => onQuizSelect('math')}
              className="px-8 py-4 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors flex items-center space-x-2 mx-auto"
            >
              <span>🧮</span>
              <span>Take Math Quiz</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};