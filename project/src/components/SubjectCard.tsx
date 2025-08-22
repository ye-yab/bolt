import React from 'react';
import { SpeakerIcon } from './icons/CustomIcons';
import { Language } from '../hooks/useLanguage';

interface SubjectCardProps {
  subject: {
    id: string;
    nameAmharic: string;
    nameEnglish: string;
    icon: string;
    progress: number;
    color: string;
    descriptionAmharic: string;
    descriptionEnglish: string;
    lessonsCompleted: number;
    totalLessons: number;
  };
  currentLanguage: Language;
  onClick: () => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface SubjectCardProps {
  subject: {
    id: string;
    nameAmharic: string;
    nameEnglish: string;
    icon: string;
    progress: number;
    color: string;
    descriptionAmharic: string;
    descriptionEnglish: string;
    lessonsCompleted: number;
    totalLessons: number;
  };
  currentLanguage: Language;
  onSelect: () => void;
  isHighContrast,
  isTTSEnabled
}
  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  currentLanguage,
  onSelect,
  isHighContrast,
  isTTSEnabled
}) => {
  const title = currentLanguage === 'am' ? subject.nameAmharic : subject.nameEnglish;
  const description = currentLanguage === 'am' ? subject.descriptionAmharic : subject.descriptionEnglish;
  
  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <button
      onClick={onSelect}
      className={`${isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-gray-200'} 
        rounded-2xl p-3 sm:p-4 lg:p-6 border-2 shadow-lg hover:scale-105 transition-all duration-300 hover:shadow-xl
        group relative overflow-hidden`}
    >
      <div className={`absolute inset-0 ${subject.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
      
      <div className="relative z-10">
        <div className="text-center mb-3">
          <div className="text-3xl sm:text-4xl lg:text-6xl mb-2 sm:mb-3 lg:mb-4">{subject.icon}</div>
          <h3 className={`text-xl font-bold ${isHighContrast ? 'text-white' : 'text-gray-800'} 
            ${currentLanguage === 'am' ? 'font-abyssinica' : ''} mb-1 sm:mb-2 text-sm sm:text-base lg:text-xl`}>
            {title}
          </h3>
          <p className={`text-xs sm:text-sm lg:text-base ${isHighContrast ? 'text-white' : 'text-gray-600'} opacity-80 leading-tight`}>
            {description}
          </p>
        </div>
        
        {/* Progress Section */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className={`text-xs ${isHighContrast ? 'text-white' : 'text-gray-600'} opacity-80`}>
              {currentLanguage === 'am' ? 'እድገት' : 'Progress'}
            </span>
            <span className={`text-xs sm:text-sm font-bold ${isHighContrast ? 'text-white' : 'text-gray-800'}`}>
              {subject.progress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
            <div 
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${subject.color}`}
              style={{ width: `${subject.progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs ${isHighContrast ? 'text-white' : 'text-gray-600'} opacity-70`}>
              {subject.lessonsCompleted}/{subject.totalLessons} {currentLanguage === 'am' ? 'ትምህርቶች' : 'lessons'}
            </span>
          </div>
        </div>
        
        <div className="flex justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              speakText(title);
            }}
            className="p-1 sm:p-1.5 lg:p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors"
          >
            <SpeakerIcon className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
          </button>
        </div>
      </div>
    </button>
  );
};