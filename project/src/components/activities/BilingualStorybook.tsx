import React, { useState } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BilingualStorybookProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
  onQuizSelect: (subjectId: string) => void;
}

export const BilingualStorybook: React.FC<BilingualStorybookProps> = ({
  isHighContrast,
  isTTSEnabled,
  onQuizSelect
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [language, setLanguage] = useState<'amharic' | 'english'>('amharic');
  const [storyCompleted, setStoryCompleted] = useState(false);
  
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const story = [
    {
      amharic: 'ጀብዳ ድንጋይ ከአንድ ሀጢአተኛ ቆንጆ ወጣት ጋር ነበረች።',
      english: 'There once was a brave young woman named Jebeda.',
      image: '👩🏾‍🌾',
      translation: { 'ጀብዳ': 'Jebeda (brave)', 'ወጣት': 'young woman' }
    },
    {
      amharic: 'እሷ ጠንካራ እና ጠንካራ አንበሳ ንብዝህ ወደ ወፍጮ ሄደች።',
      english: 'She needed to get a whisker from a fierce lion.',
      image: '🦁',
      translation: { 'አንበሳ': 'lion', 'ንብዝህ': 'whisker' }
    },
    {
      amharic: 'ጀብዳ በጣም ጠንካራ ስለነበረች አንበሳውን ሳትፈራ ቀረበችለት።',
      english: 'Jebeda was very brave, so she approached the lion without fear.',
      image: '🌟',
      translation: { 'ጠንካራ': 'brave', 'ፈራ': 'fear' }
    },
    {
      amharic: 'በመጨረሻ አንበሳው ጀብዳን ታመነ እና ንብዝሁን ሰጣት።',
      english: 'Finally, the lion trusted Jebeda and gave her his whisker.',
      image: '🤝',
      translation: { 'ታመነ': 'trusted', 'ሰጣት': 'gave her' }
    }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'amharic' ? 'am-ET' : 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  const currentStoryPage = story[currentPage];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Story Controls */}
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${textColor} font-abyssinica`}>
            የአንበሳ ንብዝሁ (The Lion's Whisker)
          </h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setLanguage(language === 'amharic' ? 'english' : 'amharic')}
              className="px-4 py-2 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors"
            >
              {language === 'amharic' ? 'English' : 'አማርኛ'}
            </button>
            <button
              onClick={() => speakText(language === 'amharic' ? currentStoryPage.amharic : currentStoryPage.english)}
              className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors"
            >
              <SpeakerIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center justify-center space-x-4 mb-4">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className={`p-2 rounded-full ${currentPage === 0 ? 'bg-gray-300' : 'bg-blue-500 hover:bg-blue-600'} transition-colors`}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <span className={`text-lg font-bold ${textColor}`}>
            {currentPage + 1} / {story.length}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(story.length - 1, currentPage + 1))}
            disabled={currentPage === story.length - 1}
            onClickCapture={() => {
              if (currentPage === story.length - 2) {
                setTimeout(() => setStoryCompleted(true), 1000);
              }
            }}
            className={`p-2 rounded-full ${currentPage === story.length - 1 ? 'bg-gray-300' : 'bg-blue-500 hover:bg-blue-600'} transition-colors`}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Story Content */}
      <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg mb-6`}>
        <div className="text-center mb-8">
          <div className="text-8xl mb-6">
            {currentStoryPage.image}
          </div>
          <div className="text-2xl font-bold mb-6 leading-relaxed">
            {language === 'amharic' ? (
              <p className={`${textColor} font-abyssinica`}>
                {currentStoryPage.amharic}
              </p>
            ) : (
              <p className={`${textColor}`}>
                {currentStoryPage.english}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Translation Helper */}
      {language === 'amharic' && (
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
          <h3 className={`text-xl font-bold ${textColor} mb-4 font-abyssinica`}>
            ቃላት ትርጉም (Word Meanings)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(currentStoryPage.translation).map(([amharic, english]) => (
              <div
                key={amharic}
                className="flex items-center justify-between p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                onClick={() => speakText(english)}
              >
                <span className={`font-bold font-abyssinica ${textColor}`}>
                  {amharic}
                </span>
                <span className={`text-sm ${textColor} opacity-70`}>
                  {english}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quiz Option */}
      {storyCompleted && (
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mt-6`}>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica mb-4`}>
              ፈተና ይውሰዱ! (Take a Quiz!)
            </h3>
            <p className={`text-lg ${textColor} opacity-80 mb-6`}>
              Excellent! You've finished reading the story. Now test your Amharic language knowledge with a quiz.
            </p>
            <button
              onClick={() => onQuizSelect('language')}
              className="px-8 py-4 rounded-xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition-colors flex items-center space-x-2 mx-auto"
            >
              <span>📚</span>
              <span>Take Language Quiz</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};