import React from 'react';
import { SpeakerIcon } from './icons/CustomIcons';
import { Language } from '../hooks/useLanguage';
import { Student } from '../App';

interface TodaysGoalProps {
  student: Student;
  currentLanguage: Language;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

export const TodaysGoal: React.FC<TodaysGoalProps> = ({
  student,
  currentLanguage,
  isHighContrast,
  isTTSEnabled
}) => {
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';
  
  // Generate a personalized goal based on student's progress
  const generateGoal = () => {
    const goals = {
      am: [
        'ዛሬ 2 የሂሳብ ትምህርቶችን ማጠናቀቅ',
        'አንድ የኢትዮጵያ ተረት ማንበብ',
        '5 አዳዲስ የአማርኛ ቃላት መማር',
        'የክራር ሙዚቃ መጫወት',
        'የተፈጥሮ ፍለጋ እንቅስቃሴ ማድረግ'
      ],
      en: [
        'Complete 2 math lessons today',
        'Read one Ethiopian folktale',
        'Learn 5 new Amharic words',
        'Practice playing the krar',
        'Explore nature activities'
      ]
    };
    
    const goalIndex = Math.floor(student.progress / 20) % goals[currentLanguage].length;
    return goals[currentLanguage][goalIndex];
  };
  
  const goal = generateGoal();
  
  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-lg font-bold ${textColor} font-abyssinica`}>
          {currentLanguage === 'am' ? 'የዛሬ ግብ' : 'Today\'s Goal'}
        </h3>
        <button
          onClick={() => speakText(goal)}
          className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors flex-shrink-0"
        >
          <SpeakerIcon className="w-4 h-4" />
        </button>
      </div>
      
      <div className="text-center">
        <div className="text-3xl mb-4">🎯</div>
        <p className={`text-base ${textColor} leading-relaxed`}>
          {goal}
        </p>
      </div>
    </div>
  );
};