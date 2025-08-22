import React, { useState, useEffect, useRef } from 'react';
import { Student } from '../App';
import { ArrowLeft, Send, Mic, MicOff } from 'lucide-react';
import { TenatIcon, SpeakerIcon, GoalIcon, HeartIcon } from './icons/CustomIcons';

interface TenatCompanionProps {
  student: Student;
  onBackClick: () => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface Message {
  id: string;
  type: 'user' | 'tenat';
  content: string;
  timestamp: Date;
  isGoal?: boolean;
  goalCompleted?: boolean;
}

interface DailyGoal {
  id: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

export const TenatCompanion: React.FC<TenatCompanionProps> = ({
  student,
  onBackClick,
  isHighContrast,
  isTTSEnabled
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [dailyGoals, setDailyGoals] = useState<DailyGoal[]>([]);
  const [showGoalSuggestions, setShowGoalSuggestions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-blue-50 to-green-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-blue-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const goalSuggestions = [
    'Complete 2 math lessons today',
    'Read one Ethiopian story',
    'Practice counting to 20',
    'Learn 3 new Amharic words',
    'Play the virtual krar for 10 minutes',
    'Identify 2 Ethiopian trees',
    'Practice writing my name',
    'Help a classmate with their work'
  ];

  const encouragementMessages = [
    'ጎበዝ! (Gobez!) You\'re doing great!',
    'Keep up the excellent work!',
    'I believe in you!',
    'Every step forward is progress!',
    'You\'re becoming smarter every day!',
    'Your hard work is paying off!',
    'I\'m proud of your effort!',
    'Learning is a beautiful journey!'
  ];

  useEffect(() => {
    // Initialize with welcome message
    const welcomeMessage: Message = {
      id: '1',
      type: 'tenat',
      content: `ሰላም ${student.name}! I'm Tenat, your learning companion. I'm here to help you set goals and support your learning journey. What would you like to achieve today?`,
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, [student.name]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const addMessage = (content: string, type: 'user' | 'tenat', isGoal = false) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      isGoal,
      goalCompleted: false
    };
    setMessages(prev => [...prev, newMessage]);
    
    if (type === 'tenat') {
      setTimeout(() => speakText(content), 500);
    }
  };

  const generateTenatResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('goal') || lowerMessage.includes('want to') || lowerMessage.includes('today')) {
      setShowGoalSuggestions(true);
      return 'Great! I can help you set a goal. Here are some suggestions based on your grade level, or you can tell me what specific goal you have in mind:';
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('difficult') || lowerMessage.includes('hard')) {
      return 'I understand it can be challenging sometimes. Let\'s break this down into smaller, manageable steps. What specific part would you like to work on first?';
    }
    
    if (lowerMessage.includes('done') || lowerMessage.includes('finished') || lowerMessage.includes('completed')) {
      const encouragement = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
      return `${encouragement} I\'m so proud of your progress! What would you like to work on next?`;
    }
    
    if (lowerMessage.includes('math')) {
      return 'Math is wonderful! Would you like to set a goal like "Complete the injera fractions game" or "Practice counting with coffee beans"? I can help make it fun and achievable!';
    }
    
    if (lowerMessage.includes('read') || lowerMessage.includes('story')) {
      return 'Reading is such a beautiful way to learn! How about we set a goal to read one Ethiopian folktale today? I can help you with any difficult words along the way.';
    }
    
    if (lowerMessage.includes('music') || lowerMessage.includes('krar')) {
      return 'Music brings joy to learning! Would you like to set a goal to play a simple melody on the virtual krar? I can guide you through it step by step.';
    }
    
    // Default encouraging response
    return 'That sounds interesting! I\'m here to support you in whatever you\'d like to learn. Would you like to set a specific goal for today, or do you need help with something you\'re working on?';
  };

  const handleSendMessage = () => {
    if (inputText.trim()) {
      addMessage(inputText, 'user');
      const response = generateTenatResponse(inputText);
      setTimeout(() => {
        addMessage(response, 'tenat');
      }, 1000);
      setInputText('');
    }
  };

  const handleGoalSuggestion = (suggestion: string) => {
    const newGoal: DailyGoal = {
      id: Date.now().toString(),
      description: suggestion,
      completed: false,
      createdAt: new Date()
    };
    setDailyGoals(prev => [...prev, newGoal]);
    addMessage(suggestion, 'user');
    addMessage(`Perfect! I've set "${suggestion}" as your goal for today. I'll check in with you later to see how you're doing. You've got this! 💪`, 'tenat', true);
    setShowGoalSuggestions(false);
  };

  const toggleGoalCompletion = (goalId: string) => {
    setDailyGoals(prev => prev.map(goal => 
      goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
    ));
    
    const goal = dailyGoals.find(g => g.id === goalId);
    if (goal && !goal.completed) {
      const encouragement = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
      addMessage(`${encouragement} You completed "${goal.description}"! 🎉`, 'tenat');
    }
  };

  const startVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.lang = 'am-ET';
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
      };
      recognition.start();
    }
  };

  return (
    <div className={`min-h-screen ${bgColor} flex flex-col`}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBackClick}
            className={`p-2 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform`}
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex items-center space-x-3">
            <TenatIcon className="w-12 h-12 text-blue-600" />
            <div>
              <h1 className={`text-2xl font-bold ${textColor} font-abyssinica`}>
                ጥናት (Tenat)
              </h1>
              <p className={`text-sm ${textColor} opacity-60`}>
                Your Learning Companion
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Goals Panel */}
      {dailyGoals.length > 0 && (
        <div className="p-4 border-b border-gray-200">
          <div className={`${cardColor} rounded-xl p-4 border-2`}>
            <div className="flex items-center space-x-2 mb-3">
              <GoalIcon className="w-5 h-5 text-green-600" />
              <h3 className={`font-bold ${textColor} font-abyssinica`}>
                የዛሬ ግቦች (Today's Goals)
              </h3>
            </div>
            <div className="space-y-2">
              {dailyGoals.map(goal => (
                <div
                  key={goal.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => toggleGoalCompletion(goal.id)}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    goal.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                  }`}>
                    {goal.completed && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className={`${textColor} ${goal.completed ? 'line-through opacity-60' : ''}`}>
                    {goal.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
              message.type === 'user'
                ? 'bg-blue-500 text-white'
                : `${cardColor} border-2 ${textColor}`
            }`}>
              {message.type === 'tenat' && (
                <div className="flex items-center space-x-2 mb-2">
                  <TenatIcon className="w-6 h-6 text-blue-600" />
                  <span className="font-bold text-sm">Tenat</span>
                  <button
                    onClick={() => speakText(message.content)}
                    className="p-1 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors"
                  >
                    <SpeakerIcon className="w-3 h-3" />
                  </button>
                </div>
              )}
              <p className="text-sm leading-relaxed">{message.content}</p>
              {message.isGoal && (
                <div className="mt-2 flex items-center space-x-1">
                  <GoalIcon className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-600 font-bold">Goal Set!</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Goal Suggestions */}
        {showGoalSuggestions && (
          <div className="space-y-2">
            <p className={`text-sm ${textColor} opacity-80 text-center`}>
              Tap a suggestion or type your own goal:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {goalSuggestions.slice(0, 6).map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleGoalSuggestion(suggestion)}
                  className="p-3 text-left rounded-xl bg-green-100 hover:bg-green-200 transition-colors border-2 border-green-200"
                >
                  <div className="flex items-center space-x-2">
                    <GoalIcon className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-800">{suggestion}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className={`flex-1 ${cardColor} rounded-2xl border-2 flex items-center px-4 py-3`}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message to Tenat..."
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <button
              onClick={startVoiceInput}
              className={`p-2 rounded-full transition-colors ${
                isListening ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className={`p-3 rounded-full transition-colors ${
              inputText.trim()
                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center justify-center space-x-4 mt-3">
          <button
            onClick={() => {
              setInputText('I need help with my math lesson');
              handleSendMessage();
            }}
            className="px-4 py-2 rounded-xl bg-yellow-100 hover:bg-yellow-200 transition-colors text-sm font-bold text-yellow-800"
          >
            Need Help
          </button>
          <button
            onClick={() => {
              setInputText('I want to set a new goal');
              handleSendMessage();
            }}
            className="px-4 py-2 rounded-xl bg-green-100 hover:bg-green-200 transition-colors text-sm font-bold text-green-800"
          >
            Set Goal
          </button>
          <button
            onClick={() => {
              setInputText('I completed my task!');
              handleSendMessage();
            }}
            className="px-4 py-2 rounded-xl bg-purple-100 hover:bg-purple-200 transition-colors text-sm font-bold text-purple-800"
          >
            I'm Done!
          </button>
        </div>
      </div>
    </div>
  );
};