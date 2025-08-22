import React, { useState, useEffect } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';
import { Award, CheckCircle, X, RotateCcw } from 'lucide-react';

interface QuizActivityProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
  subjectId: string | null;
}

interface Question {
  id: string;
  question: string;
  questionAmharic: string;
  options: string[];
  optionsAmharic: string[];
  correctAnswer: number;
  explanation: string;
  explanationAmharic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  subject: string;
}

interface Badge {
  id: string;
  name: string;
  nameAmharic: string;
  icon: string;
  description: string;
  requirement: string;
}

export const QuizActivity: React.FC<QuizActivityProps> = ({
  isHighContrast,
  isTTSEnabled,
  subjectId
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  const [isOffline, setIsOffline] = useState(false);
  const [pendingSubmissions, setPendingSubmissions] = useState<any[]>([]);

  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-blue-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const questions: Question[] = [
    {
      id: 'math-1',
      question: 'If you divide an injera into 4 equal parts and eat 2 parts, what fraction did you eat?',
      questionAmharic: 'እንጀራን በ4 እኩል ክፍሎች ከከፈሉ እና 2 ክፍሎችን ከበሉ ምን ያህል ክፍልፋይ በሉ?',
      options: ['1/4', '2/4 (1/2)', '3/4', '4/4 (1)'],
      optionsAmharic: ['አንድ አራተኛ', 'ሁለት አራተኛ (አንድ ሁለተኛ)', 'ሶስት አራተኛ', 'አራት አራተኛ (አንድ ሙሉ)'],
      correctAnswer: 1,
      explanation: 'You ate 2 out of 4 parts, which equals 2/4 or 1/2.',
      explanationAmharic: '4 ክፍሎች ውስጥ 2 ክፍሎችን በሉ፣ ይህም 2/4 ወይም 1/2 ይሆናል።',
      difficulty: 'easy',
      subject: 'Mathematics'
    },
    {
      id: 'culture-1',
      question: 'Which ancient Ethiopian city is famous for its rock-hewn churches?',
      questionAmharic: 'የትኛው ጥንታዊ የኢትዮጵያ ከተማ በድንጋይ የተቆረጡ ቤተክርስቲያናት ዝነኛ ነው?',
      options: ['Axum', 'Lalibela', 'Gondar', 'Harar'],
      optionsAmharic: ['አክሱም', 'ላሊበላ', 'ጎንደር', 'ሐረር'],
      correctAnswer: 1,
      explanation: 'Lalibela is famous for its 11 rock-hewn churches carved in the 12th century.',
      explanationAmharic: 'ላሊበላ በ12ኛው ክፍለ ዘመን በተቆረጡ 11 የድንጋይ ቤተክርስቲያናት ዝነኛ ነች።',
      difficulty: 'medium',
      subject: 'Culture'
    },
    {
      id: 'science-1',
      question: 'Lucy, the famous fossil, was discovered in which region of Ethiopia?',
      questionAmharic: 'ሉሲ የተባለችው ዝነኛ ቅሪተ አካል በኢትዮጵያ የትኛው ክልል ተገኘች?',
      options: ['Tigray', 'Amhara', 'Afar', 'Oromia'],
      optionsAmharic: ['ትግራይ', 'አማራ', 'አፋር', 'ኦሮሚያ'],
      correctAnswer: 2,
      explanation: 'Lucy was discovered in the Afar region in 1974 by Donald Johanson.',
      explanationAmharic: 'ሉሲ በ1974 በአፋር ክልል በዶናልድ ጆሃንሰን ተገኘች።',
      difficulty: 'medium',
      subject: 'Science'
    },
    {
      id: 'language-1',
      question: 'How do you say "Thank you" in Amharic?',
      questionAmharic: '"አመሰግናለሁ" በአማርኛ እንዴት ይባላል?',
      options: ['Selam', 'Ameseginalehu', 'Dehna', 'Gobez'],
      optionsAmharic: ['ሰላም', 'አመሰግናለሁ', 'ደህና', 'ጎበዝ'],
      correctAnswer: 1,
      explanation: '"Ameseginalehu" means "Thank you" in Amharic.',
      explanationAmharic: '"አመሰግናለሁ" በአማርኛ "Thank you" ማለት ነው።',
      difficulty: 'easy',
      subject: 'Language'
    },
    {
      id: 'geography-1',
      question: 'What is the highest mountain in Ethiopia?',
      questionAmharic: 'በኢትዮጵያ ውስጥ ከፍተኛው ተራራ ምንድን ነው?',
      options: ['Mount Entoto', 'Ras Dashen', 'Mount Zuqualla', 'Mount Guna'],
      optionsAmharic: ['እንጦጦ ተራራ', 'ራስ ዳሸን', 'ዙቋላ ተራራ', 'ጉና ተራራ'],
      correctAnswer: 1,
      explanation: 'Ras Dashen is the highest peak in Ethiopia at 4,550 meters above sea level.',
      explanationAmharic: 'ራስ ዳሸን በኢትዮጵያ ከፍተኛው ተራራ ሲሆን ከባህር ወለል በላይ 4,550 ሜትር ከፍታ አለው።',
      difficulty: 'hard',
      subject: 'Science'
    },
    {
      id: 'math-2',
      question: 'What is 3 + 5?',
      questionAmharic: '3 + 5 ምን ያህል ነው?',
      options: ['6', '7', '8', '9'],
      optionsAmharic: ['ስድስት', 'ሰባት', 'ስምንት', 'ዘጠኝ'],
      correctAnswer: 2,
      explanation: '3 + 5 equals 8.',
      explanationAmharic: '3 + 5 ስምንት ይሆናል።',
      difficulty: 'easy',
      subject: 'Mathematics'
    },
    {
      id: 'language-2',
      question: 'What does "ሰላም" mean in English?',
      questionAmharic: '"ሰላም" በእንግሊዝኛ ምን ማለት ነው?',
      options: ['Goodbye', 'Hello/Peace', 'Thank you', 'Please'],
      optionsAmharic: ['ሰላምታ መለያ', 'ሰላምታ/ሰላም', 'አመሰግናለሁ', 'እባክዎ'],
      correctAnswer: 1,
      explanation: '"ሰላም" means "Hello" or "Peace" in English.',
      explanationAmharic: '"ሰላም" በእንግሊዝኛ "Hello" ወይም "Peace" ማለት ነው።',
      difficulty: 'easy',
      subject: 'Language'
    },
    {
      id: 'culture-2',
      question: 'What is the traditional Ethiopian instrument with strings called?',
      questionAmharic: 'ገመድ ያለው ባህላዊ የኢትዮጵያ መሳሪያ ምን ይባላል?',
      options: ['Drums', 'Krar', 'Flute', 'Bell'],
      optionsAmharic: ['ከበሮ', 'ክራር', 'ዘፈን', 'ደወል'],
      correctAnswer: 1,
      explanation: 'The krar is a traditional Ethiopian string instrument.',
      explanationAmharic: 'ክራር ባህላዊ የኢትዮጵያ የገመድ መሳሪያ ነው።',
      difficulty: 'easy',
      subject: 'Culture'
    }
  ];

  // Filter questions based on subjectId
  const getFilteredQuestions = () => {
    if (!subjectId) {
      return questions; // Show all questions if no specific subject
    }
    
    const subjectMapping: { [key: string]: string } = {
      'math': 'Mathematics',
      'language': 'Language', 
      'science': 'Science',
      'culture': 'Culture'
    };
    
    const targetSubject = subjectMapping[subjectId];
    return questions.filter(q => q.subject === targetSubject);
  };

  const filteredQuestions = getFilteredQuestions();

  const badges: Badge[] = [
    {
      id: 'lalibela-cross',
      name: 'Lalibela Scholar',
      nameAmharic: 'የላሊበላ ምሁር',
      icon: '⛪',
      description: 'Mastered Ethiopian heritage questions',
      requirement: 'Answer 3 heritage questions correctly'
    },
    {
      id: 'lucy-fossil',
      name: 'Lucy\'s Discoverer',
      nameAmharic: 'የሉሲ ፈላጊ',
      icon: '🦴',
      description: 'Expert in Ethiopian paleontology',
      requirement: 'Answer science questions perfectly'
    },
    {
      id: 'coffee-master',
      name: 'Coffee Origin Master',
      nameAmharic: 'የቡና መነሻ ማስተር',
      icon: '☕',
      description: 'Knows Ethiopian cultural origins',
      requirement: 'Score 80% or higher on quiz'
    },
    {
      id: 'amharic-expert',
      name: 'Amharic Expert',
      nameAmharic: 'የአማርኛ ባለሙያ',
      icon: '📝',
      description: 'Fluent in Amharic language',
      requirement: 'Perfect score on language questions'
    },
    {
      id: 'mountain-climber',
      name: 'Mountain Explorer',
      nameAmharic: 'የተራራ ፈላጊ',
      icon: '🏔️',
      description: 'Knows Ethiopian geography',
      requirement: 'Answer geography questions correctly'
    }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const speakFeedback = (isCorrect: boolean) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const feedback = isCorrect ? 'ትክክል! ጎበዝ!' : 'እንደገና ይሞክሩ!';
      const utterance = new SpeechSynthesisUtterance(feedback);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === filteredQuestions[currentQuestion].correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setShowFeedback(true);
    speakFeedback(isCorrect);
    
    // Auto-advance after 3 seconds
    setTimeout(() => {
      if (currentQuestion < filteredQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        completeQuiz();
      }
    }, 3000);
  };

  const completeQuiz = () => {
    setQuizCompleted(true);
    const percentage = (score / filteredQuestions.length) * 100;
    
    // Award badges based on performance
    const newBadges: Badge[] = [];
    
    if (percentage >= 80) {
      newBadges.push(badges.find(b => b.id === 'coffee-master')!);
    }
    
    if (score === filteredQuestions.length) {
      newBadges.push(badges.find(b => b.id === 'amharic-expert')!);
    }
    
    // Check for subject-specific badges
    const heritageCorrect = filteredQuestions.filter((q, i) => 
      q.subject === 'Culture' && selectedAnswer === q.correctAnswer
    ).length;
    
    if (heritageCorrect >= 1) {
      newBadges.push(badges.find(b => b.id === 'lalibela-cross')!);
    }
    
    setEarnedBadges(newBadges);
    
    // Handle offline submission
    if (isOffline) {
      const submission = {
        score,
        percentage,
        completedAt: new Date(),
        badges: newBadges
      };
      setPendingSubmissions([...pendingSubmissions, submission]);
      speakText('Quiz completed! Results will sync when online.');
    } else {
      speakText(`Quiz completed! You scored ${percentage}% and earned ${newBadges.length} badges!`);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizCompleted(false);
    setEarnedBadges([]);
  };

  // Simulate offline detection
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (quizCompleted) {
    const percentage = Math.round((score / filteredQuestions.length) * 100);
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg text-center`}>
          <div className="text-8xl mb-6">🎉</div>
          <h2 className={`text-3xl font-bold ${textColor} font-abyssinica mb-4`}>
            ፈተናው ተጠናቅቋል! (Quiz Completed!)
          </h2>
          
          <div className="mb-8">
            <div className={`text-6xl font-bold ${textColor} mb-2`}>
              {percentage}%
            </div>
            <p className={`text-xl ${textColor} opacity-80`}>
              {score} out of {filteredQuestions.length} correct
            </p>
          </div>

          {/* Performance Message */}
          <div className={`p-6 rounded-xl mb-8 ${
            percentage >= 90 ? 'bg-green-100' :
            percentage >= 70 ? 'bg-yellow-100' :
            'bg-red-100'
          }`}>
            <p className={`text-xl font-bold ${
              percentage >= 90 ? 'text-green-800' :
              percentage >= 70 ? 'text-yellow-800' :
              'text-red-800'
            } font-abyssinica mb-2`}>
              {percentage >= 90 ? 'በጣም ጎበዝ! (Excellent!)' :
               percentage >= 70 ? 'ጥሩ! (Good!)' :
               'እንደገና ይሞክሩ! (Try Again!)'}
            </p>
            <p className={`${
              percentage >= 90 ? 'text-green-700' :
              percentage >= 70 ? 'text-yellow-700' :
              'text-red-700'
            }`}>
              {percentage >= 90 ? 'Outstanding performance! You\'ve mastered the material.' :
               percentage >= 70 ? 'Good work! Keep practicing to improve further.' :
               'Don\'t give up! Review the material and try again.'}
            </p>
          </div>

          {/* Earned Badges */}
          {earnedBadges.length > 0 && (
            <div className="mb-8">
              <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
                የተገኙ ሽልማቶች (Earned Badges)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {earnedBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-4 text-white"
                  >
                    <div className="text-4xl mb-2">{badge.icon}</div>
                    <h4 className="font-bold text-lg mb-1">{badge.nameAmharic}</h4>
                    <p className="text-sm opacity-90">{badge.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Offline Status */}
          {isOffline && (
            <div className="bg-orange-100 rounded-xl p-4 mb-6">
              <p className="text-orange-800 font-bold">
                📡 Offline Mode - Results will sync when connection is restored
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={resetQuiz}
              className="px-8 py-4 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors flex items-center space-x-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Take Quiz Again</span>
            </button>
            
            <button
              onClick={() => speakText(`You scored ${percentage} percent and earned ${earnedBadges.length} badges. Excellent work!`)}
              className="px-8 py-4 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2"
            >
              <SpeakerIcon className="w-5 h-5" />
              <span>Hear Results</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = filteredQuestions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Quiz Header */}
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${textColor} font-abyssinica`}>
            {subjectId ? `${subjectId.charAt(0).toUpperCase() + subjectId.slice(1)} ፈተና` : 'ፈተና'} (Interactive Quiz)
          </h2>
          <div className="flex items-center space-x-4">
            <div className={`text-lg font-bold ${textColor}`}>
              {currentQuestion + 1} / {filteredQuestions.length}
            </div>
            <button
              onClick={() => speakText(currentQ.questionAmharic)}
              className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors"
            >
              <SpeakerIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-blue-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg mb-6`}>
        <div className="text-center mb-8">
          <div className="text-6xl mb-6">
            {currentQ.subject === 'Mathematics' ? '🧮' :
             currentQ.subject === 'Ethiopian Heritage' ? '🏛️' :
             currentQ.subject === 'Science' ? '🔬' :
             currentQ.subject === 'Amharic Language' ? '📝' :
             '🌍'}
          </div>
          
          <div className={`px-4 py-2 rounded-full text-sm font-bold mb-6 ${
            currentQ.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
            currentQ.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {currentQ.subject} • {currentQ.difficulty}
          </div>
          
          <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
            {currentQ.questionAmharic}
          </h3>
          <p className={`text-xl ${textColor} opacity-80`}>
            {currentQ.question}
          </p>
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showFeedback && handleAnswerSelect(index)}
              disabled={showFeedback}
              className={`p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                showFeedback
                  ? index === currentQ.correctAnswer
                    ? 'bg-green-100 border-green-500 text-green-800'
                    : selectedAnswer === index
                    ? 'bg-red-100 border-red-500 text-red-800'
                    : 'bg-gray-100 border-gray-300 text-gray-600'
                  : selectedAnswer === index
                  ? 'bg-blue-100 border-blue-500 text-blue-800'
                  : 'bg-white border-gray-300 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg mb-2 font-abyssinica">
                    {currentQ.optionsAmharic[index]}
                  </p>
                  <p className="opacity-80">
                    {option}
                  </p>
                </div>
                {showFeedback && (
                  <div className="text-2xl">
                    {index === currentQ.correctAnswer ? (
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    ) : selectedAnswer === index ? (
                      <X className="w-8 h-8 text-red-600" />
                    ) : null}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className={`mt-8 p-6 rounded-xl ${
            selectedAnswer === currentQ.correctAnswer
              ? 'bg-green-50 border-2 border-green-200'
              : 'bg-red-50 border-2 border-red-200'
          }`}>
            <div className="flex items-start space-x-3">
              <div className="text-3xl">
                {selectedAnswer === currentQ.correctAnswer ? '🎉' : '🤔'}
              </div>
              <div>
                <h4 className={`font-bold text-xl mb-2 font-abyssinica ${
                  selectedAnswer === currentQ.correctAnswer ? 'text-green-800' : 'text-red-800'
                }`}>
                  {selectedAnswer === currentQ.correctAnswer ? 'ትክክል! (Correct!)' : 'እንደገና ይሞክሩ! (Try Again!)'}
                </h4>
                <p className={`text-lg mb-2 font-abyssinica ${
                  selectedAnswer === currentQ.correctAnswer ? 'text-green-700' : 'text-red-700'
                }`}>
                  {currentQ.explanationAmharic}
                </p>
                <p className={`${
                  selectedAnswer === currentQ.correctAnswer ? 'text-green-600' : 'text-red-600'
                }`}>
                  {currentQ.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Score Display */}
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Award className="w-8 h-8 text-yellow-500" />
            <div>
              <p className={`font-bold ${textColor}`}>Current Score</p>
              <p className={`text-2xl font-bold ${textColor}`}>
                {score} / {currentQuestion + (showFeedback ? 1 : 0)}
              </p>
            </div>
          </div>
          
          {isOffline && (
            <div className="bg-orange-100 rounded-lg px-4 py-2">
              <p className="text-orange-800 font-bold text-sm">📡 Offline Mode</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};