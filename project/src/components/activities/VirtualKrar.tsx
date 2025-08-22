import React, { useState } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';

interface VirtualKrarProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
  onQuizSelect: (subjectId: string) => void;
}

export const VirtualKrar: React.FC<VirtualKrarProps> = ({
  isHighContrast,
  isTTSEnabled,
  onQuizSelect
}) => {
  const [playingString, setPlayingString] = useState<number | null>(null);
  const [playedNotes, setPlayedNotes] = useState<number[]>([]);
  const [gameMode, setGameMode] = useState<'free' | 'follow'>('free');
  const [sequence] = useState([1, 3, 5, 2, 4]); // Sample sequence for follow mode
  const [currentStep, setCurrentStep] = useState(0);
  const [musicLessonCompleted, setMusicLessonCompleted] = useState(false);

  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const playNote = (stringNumber: number) => {
    setPlayingString(stringNumber);
    setPlayedNotes([...playedNotes, stringNumber]);
    
    // Simulate playing sound
    if (gameMode === 'follow') {
      if (stringNumber === sequence[currentStep]) {
        setCurrentStep(currentStep + 1);
        if (currentStep + 1 === sequence.length) {
          speakText('Gobez! You completed the sequence!');
          setMusicLessonCompleted(true);
          setTimeout(() => {
            setCurrentStep(0);
            setPlayedNotes([]);
          }, 2000);
        }
      } else {
        speakText('Try again!');
        setCurrentStep(0);
        setPlayedNotes([]);
      }
    } else {
      // In free play mode, consider lesson completed after playing 5 notes
      if (playedNotes.length >= 4) {
        setMusicLessonCompleted(true);
      }
    }
    
    setTimeout(() => setPlayingString(null), 300);
  };

  const startFollowMode = () => {
    setGameMode('follow');
    setCurrentStep(0);
    setPlayedNotes([]);
    speakText('Follow the sequence by tapping the glowing strings');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Instructions */}
      <div className={`${cardColor} rounded-2xl p-4 sm:p-6 border-2 shadow-lg mb-4 sm:mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-lg sm:text-xl lg:text-2xl font-bold ${textColor} font-abyssinica`}>
            ክራር ይጫወቱ (Play the Krar)
          </h2>
          <button
            onClick={() => speakText('Touch the strings to play beautiful music on the traditional Ethiopian krar')}
            className="p-1.5 sm:p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors flex-shrink-0"
          >
            <SpeakerIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <p className={`text-sm sm:text-base lg:text-lg ${textColor} opacity-80 mb-4`}>
          Touch the strings to play beautiful music!
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <button
            onClick={() => setGameMode('free')}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold transition-colors text-sm sm:text-base ${
              gameMode === 'free' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Free Play
          </button>
          <button
            onClick={startFollowMode}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold transition-colors text-sm sm:text-base ${
              gameMode === 'follow' 
                ? 'bg-purple-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Follow Mode
          </button>
        </div>
      </div>

      {/* Virtual Krar */}
      <div className={`${cardColor} rounded-2xl p-4 sm:p-6 lg:p-8 border-2 shadow-lg mb-4 sm:mb-6`}>
        <div className="flex justify-center">
          <div className="relative">
            <svg width="300" height="375" viewBox="0 0 400 500" className="w-72 h-90 sm:w-80 sm:h-100 lg:w-96 lg:h-120">
              {/* Krar body */}
              <ellipse
                cx="200"
                cy="300"
                rx="150"
                ry="180"
                fill="#8B4513"
                stroke="#654321"
                strokeWidth="3"
              />
              
              {/* Sound hole */}
              <circle
                cx="200"
                cy="300"
                r="30"
                fill="#2D1810"
                stroke="#654321"
                strokeWidth="2"
              />
              
              {/* Neck */}
              <rect
                x="180"
                y="50"
                width="40"
                height="120"
                fill="#A0522D"
                stroke="#654321"
                strokeWidth="2"
              />
              
              {/* Tuning pegs */}
              {[1, 2, 3, 4, 5].map((peg) => (
                <circle
                  key={peg}
                  cx={160 + peg * 16}
                  cy="70"
                  r="8"
                  fill="#654321"
                />
              ))}
              
              {/* Strings */}
              {[1, 2, 3, 4, 5].map((string) => {
                const x = 160 + string * 16;
                const isGlowing = gameMode === 'follow' && string === sequence[currentStep];
                const isPlaying = playingString === string;
                
                return (
                  <g key={string}>
                    <line
                      x1={x}
                      y1="80"
                      x2={x}
                      y2="450"
                      stroke={isGlowing ? '#FFD700' : '#F5DEB3'}
                      strokeWidth={isPlaying ? '4' : '2'}
                      className={isGlowing ? 'animate-pulse' : ''}
                    />
                    <rect
                      x={x - 15}
                      y="80"
                      width="30"
                      height="370"
                      fill="transparent"
                      className="cursor-pointer hover:fill-yellow-100 hover:fill-opacity-20"
                      onClick={() => playNote(string)}
                    />
                  </g>
                );
              })}
              
              {/* Bridge */}
              <rect
                x="120"
                y="440"
                width="160"
                height="20"
                fill="#654321"
                rx="10"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Game Status */}
      {gameMode === 'follow' && (
        <div className={`${cardColor} rounded-2xl p-4 sm:p-6 border-2 shadow-lg`}>
          <div className="text-center">
            <h3 className={`text-lg sm:text-xl font-bold ${textColor} mb-4 font-abyssinica`}>
              ቅደም ተከተል ይከተሉ (Follow the Sequence)
            </h3>
            <div className="flex justify-center space-x-1 sm:space-x-2 mb-4">
              {sequence.map((note, index) => (
                <div
                  key={index}
                  className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-sm sm:text-base ${
                    index < currentStep
                      ? 'bg-green-500 text-white'
                      : index === currentStep
                      ? 'bg-yellow-500 text-black animate-pulse'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {note}
                </div>
              ))}
            </div>
            <p className={`text-sm sm:text-base lg:text-lg ${textColor}`}>
              Step {currentStep + 1} of {sequence.length}
            </p>
          </div>
        </div>
      )}

      {/* Quiz Option */}
      {musicLessonCompleted && (
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica mb-4`}>
              ፈተና ይውሰዱ! (Take a Quiz!)
            </h3>
            <p className={`text-lg ${textColor} opacity-80 mb-6`}>
              Wonderful music making! You've learned about the traditional krar. Now test your cultural knowledge with a quiz.
            </p>
            <button
              onClick={() => onQuizSelect('culture')}
              className="px-8 py-4 rounded-xl bg-yellow-500 text-white font-bold hover:bg-yellow-600 transition-colors flex items-center space-x-2 mx-auto"
            >
              <span>🎵</span>
              <span>Take Culture Quiz</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};