import React from 'react';
import { Student, ActivityType } from '../App';
import { SubjectCard } from './SubjectCard';
import { ProgressCoffee } from './ProgressCoffee';
import { TodaysGoal } from './TodaysGoal';
import { Search, Bell, MessageCircle, Trophy, Coffee, GraduationCap, Library, ClipboardList, Plus, Wifi, CloudOff, LogOut, PlayCircle, X, Menu } from 'lucide-react';
import { Language } from '../hooks/useLanguage';

interface StudentDashboardProps {
  student: Student;
  currentLanguage: Language;
  isOffline: boolean;
  lastSync: string;
  onActivitySelect: (activity: ActivityType) => void;
  onRewardsClick: () => void;
  onTenatClick: () => void;
  onCoursesClick: () => void;
  onLibraryClick: () => void;
  onAssignmentsClick: () => void;
  onVideosClick: () => void;
  onBackClick: () => void;
  onLogout: () => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface Notification {
  id: string;
  title: string;
  titleAmharic: string;
  message: string;
  messageAmharic: string;
  type: 'assignment' | 'achievement' | 'reminder' | 'system';
  timestamp: Date;
  read: boolean;
  icon: string;
}
export function StudentDashboard({ 
  student, 
  currentLanguage,
  isOffline,
  lastSync,
  onActivitySelect, 
  onRewardsClick, 
  onTenatClick,
  onCoursesClick,
  onLibraryClick,
  onAssignmentsClick,
  onVideosClick,
  onBackClick, 
  onLogout,
  isHighContrast,
  isTTSEnabled 
}: StudentDashboardProps) {
  const [showSearch, setShowSearch] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);
  const [notifications, setNotifications] = React.useState<Notification[]>([
    {
      id: '1',
      title: 'New Assignment Available',
      titleAmharic: 'አዲስ ተግባር ተዘጋጅቷል',
      message: 'Your teacher has assigned a new Ethiopian culture project.',
      messageAmharic: 'መምህርዎ አዲስ የኢትዮጵያ ባህል ፕሮጀክት ሰጥተዋል።',
      type: 'assignment',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false,
      icon: '📝'
    },
    {
      id: '2',
      title: 'Achievement Unlocked!',
      titleAmharic: 'ሽልማት ተገኝቷል!',
      message: 'You earned the "Math Explorer" badge for completing fractions.',
      messageAmharic: 'ክፍልፋዮችን በመጨረስ "የሂሳብ ፈላጊ" ሽልማት አገኙ።',
      type: 'achievement',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      read: false,
      icon: '🏆'
    },
    {
      id: '3',
      title: 'Reading Reminder',
      titleAmharic: 'የንባብ ማስታወሻ',
      message: 'Don\'t forget to read today\'s Ethiopian folktale!',
      messageAmharic: 'የዛሬን የኢትዮጵያ ተረት ማንበብ አይርሱ!',
      type: 'reminder',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      read: true,
      icon: '📚'
    }
  ]);
  const subjects = [
    { 
      id: 'math', 
      nameAmharic: 'ሂሳብ',
      nameEnglish: 'Mathematics',
      icon: '🔢', 
      progress: 75, 
      color: 'bg-gradient-to-r from-blue-400 to-blue-600',
      descriptionAmharic: 'ቁጥሮች እና ችግር መፍታት',
      descriptionEnglish: 'Numbers and problem solving',
      lessonsCompleted: 12,
      totalLessons: 16
    },
    { 
      id: 'language', 
      nameAmharic: 'አማርኛ',
      nameEnglish: 'Amharic Language',
      icon: '📚', 
      progress: 60, 
      color: 'bg-gradient-to-r from-green-400 to-green-600',
      descriptionAmharic: 'ንባብ እና ጽሁፍ ክህሎቶች',
      descriptionEnglish: 'Reading and writing skills',
      lessonsCompleted: 9,
      totalLessons: 15
    },
    { 
      id: 'science', 
      nameAmharic: 'ሳይንስ',
      nameEnglish: 'Science',
      icon: '🔬', 
      progress: 45, 
      color: 'bg-gradient-to-r from-purple-400 to-purple-600',
      descriptionAmharic: 'በዙሪያችን ያለውን ዓለም ማሰስ',
      descriptionEnglish: 'Explore the world around us',
      lessonsCompleted: 7,
      totalLessons: 14
    },
    { 
      id: 'music', 
      nameAmharic: 'ሙዚቃ',
      nameEnglish: 'Music',
      icon: '🎵', 
      progress: 80, 
      color: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
      descriptionAmharic: 'ባህላዊ እና ዘመናዊ ሙዚቃ',
      descriptionEnglish: 'Traditional and modern music',
      lessonsCompleted: 10,
      totalLessons: 12
    }
  ];

  const mobileMenuItems = [
    {
      id: 'notifications',
      nameAmharic: 'ማሳወቂያዎች',
      nameEnglish: 'Notifications',
      icon: Bell,
      color: 'bg-gradient-to-r from-blue-400 to-blue-600',
      onClick: () => setShowNotifications(!showNotifications)
    },
    {
      id: 'search',
      nameAmharic: 'ፈልግ',
      nameEnglish: 'Search',
      icon: Search,
      color: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
      onClick: () => setShowSearch(!showSearch)
    },
    {
      id: 'tenat',
      nameAmharic: 'ጥናት (Tenat)',
      nameEnglish: 'Tenat Companion',
      icon: MessageCircle,
      color: 'bg-gradient-to-r from-purple-400 to-purple-600',
      onClick: onTenatClick
    }
  ];

  // Search functionality
  const searchableItems = [
    ...subjects.map(subject => ({
      type: 'subject',
      title: currentLanguage === 'am' ? subject.nameAmharic : subject.nameEnglish,
      description: currentLanguage === 'am' ? subject.descriptionAmharic : subject.descriptionEnglish,
      icon: subject.icon,
      action: () => onActivitySelect(subject.id as ActivityType)
    })),
    ...mobileMenuItems.filter(item => ['courses', 'library', 'assignments', 'videos'].includes(item.id)).map(action => ({
      type: 'action',
      title: currentLanguage === 'am' ? action.nameAmharic : action.nameEnglish,
      description: `Navigate to ${action.nameEnglish}`,
      icon: '🔗',
      action: action.onClick
    })),
    {
      type: 'feature',
      title: currentLanguage === 'am' ? 'ሽልማቶች' : 'Rewards',
      description: 'View your badges and achievements',
      icon: '🏆',
      action: onRewardsClick
    },
    {
      type: 'feature',
      title: currentLanguage === 'am' ? 'ጥናት (Tenat)' : 'Tenat Companion',
      description: 'Chat with your AI learning companion',
      icon: '🤖',
      action: onTenatClick
    }
  ];

  const filteredSearchResults = searchableItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(notification =>
      notification.id === notificationId
        ? { ...notification, read: true }
        : notification
    ));
  };

  const unreadNotifications = notifications.filter(n => !n.read);

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };
  const containerClasses = `
    min-h-screen p-6 transition-all duration-300
    ${isHighContrast ? 'bg-black text-white' : 'bg-gradient-to-br from-green-50 to-yellow-50'}
    overflow-hidden
  `;

  const cardClasses = `
    rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl
    ${isHighContrast ? 'bg-gray-800 border-2 border-white' : 'bg-white/80 backdrop-blur-sm'}
  `;

  return (
    <div className={containerClasses}>
      {/* Facebook-style Header */}
      <div className={`sticky top-0 z-50 ${isHighContrast ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 py-3`}>
        <div className="flex items-center justify-between">
          {/* Left: Student Info */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-xl">
              {student.avatar}
            </div>
            <div>
              <h1 className={`text-lg font-bold ${isHighContrast ? 'text-white' : 'text-gray-900'}`}>
                {student.name}
              </h1>
              <p className={`text-xs ${isHighContrast ? 'text-gray-400' : 'text-gray-500'}`}>
                {student.grade}
              </p>
            </div>
          </div>
          
          {/* Right: Action Icons */}
          <div className="flex items-center space-x-3 sm:hidden">
            {/* Always Visible Quick Actions */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={onCoursesClick}
                className={`p-1.5 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-200 hover:scale-110 hover:shadow-md`}
                title="Courses"
              >
                <GraduationCap className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform`} />
              </button>
              <button 
                onClick={onLibraryClick}
                className={`p-1.5 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-200 hover:scale-110 hover:shadow-md`}
                title="Library"
              >
                <Library className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform`} />
              </button>
              <button 
                onClick={onAssignmentsClick}
                className={`p-1.5 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-200 hover:scale-110 hover:shadow-md`}
                title="Assignments"
              >
                <ClipboardList className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform`} />
              </button>
              <button 
                onClick={onVideosClick}
                className={`p-1.5 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-200 hover:scale-110 hover:shadow-md`}
                title="Videos"
              >
                <PlayCircle className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform`} />
              </button>
            </div>
            
            <button
              onClick={() => setShowMobileMenu(true)}
              className={`p-2 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
            >
              <Menu className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'}`} />
            </button>
          </div>

          {/* Desktop/Tablet Action Icons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Online/Offline Status */}
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-full transition-all duration-300 ${
              isOffline 
                ? 'bg-red-100 hover:bg-red-200 text-red-700' 
                : 'bg-green-100 hover:bg-green-200 text-green-700'
            }`}>
              {isOffline ? <CloudOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
              <span className="text-xs font-medium hidden md:inline">
                {isOffline ? 'Offline' : 'Online'}
              </span>
              {isOffline && <div className="text-xs opacity-75 hidden lg:inline">Last sync: {lastSync}</div>}
            </div>
            
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className={`p-2 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors relative`}
            >
              <Search className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform hover:scale-110`} />
            </button>
            <button 
              onClick={onTenatClick}
              className={`p-2 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-200 hover:scale-110 hover:shadow-md`}
            >
              <MessageCircle className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform`} />
            </button>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative p-2 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all duration-200 hover:scale-110 hover:shadow-md group`}
            >
              <Bell className={`w-5 h-5 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} transition-transform group-hover:animate-pulse`} />
              {/* Notification Badge */}
              {unreadNotifications.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{unreadNotifications.length}</span>
                </div>
              )}
            </button>
            <button 
              onClick={onLogout}
              className={`p-2 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-red-700' : 'bg-gray-100 hover:bg-red-100'} transition-all duration-200 hover:scale-110 hover:shadow-md group`}
              title="Logout"
            >
              <LogOut className={`w-5 h-5 ${isHighContrast ? 'text-gray-300 group-hover:text-white' : 'text-gray-600 group-hover:text-red-600'} transition-colors`} />
            </button>
          </div>
        </div>

        {/* Search Dropdown */}
        {showSearch && (
          <div className={`absolute top-full left-0 right-0 ${isHighContrast ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t shadow-lg z-40`}>
            <div className="p-4">
              <div className="flex items-center space-x-3 mb-4">
                <Search className="w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={currentLanguage === 'am' ? 'ፈልግ...' : 'Search...'}
                  className={`flex-1 bg-transparent outline-none text-lg ${isHighContrast ? 'text-white placeholder-gray-400' : 'text-gray-800 placeholder-gray-500'}`}
                  autoFocus
                />
                <button
                  onClick={() => setShowSearch(false)}
                  className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              
              {searchQuery && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {filteredSearchResults.length > 0 ? (
                    filteredSearchResults.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          item.action();
                          setShowSearch(false);
                          setSearchQuery('');
                        }}
                        className={`w-full text-left p-3 rounded-lg ${isHighContrast ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{item.icon}</span>
                          <div>
                            <p className={`font-bold ${isHighContrast ? 'text-white' : 'text-gray-800'}`}>
                              {item.title}
                            </p>
                            <p className={`text-sm ${isHighContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className={`${isHighContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                        {currentLanguage === 'am' ? 'ምንም ውጤት አልተገኘም' : 'No results found'}
                      </p>
                    </div>
                  )}
                </div>
              )}
              
              {!searchQuery && (
                <div className="space-y-2">
                  <p className={`text-sm font-bold ${isHighContrast ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                    {currentLanguage === 'am' ? 'ፈጣን ፍለጋ' : 'Quick Search'}
                  </p>
                  {searchableItems.slice(0, 6).map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        item.action();
                        setShowSearch(false);
                      }}
                      className={`w-full text-left p-3 rounded-lg ${isHighContrast ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <p className={`font-bold ${isHighContrast ? 'text-white' : 'text-gray-800'}`}>
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div className={`absolute top-full right-0 w-80 ${isHighContrast ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border shadow-lg rounded-lg mt-2 z-40`}>
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold text-lg ${isHighContrast ? 'text-white' : 'text-gray-800'}`}>
                  {currentLanguage === 'am' ? 'ማሳወቂያዎች' : 'Notifications'}
                </h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      onClick={() => markNotificationAsRead(notification.id)}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        notification.read
                          ? isHighContrast ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
                          : isHighContrast ? 'bg-blue-900 hover:bg-blue-800' : 'bg-blue-50 hover:bg-blue-100'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl flex-shrink-0">{notification.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className={`font-bold text-sm ${isHighContrast ? 'text-white' : 'text-gray-800'} ${currentLanguage === 'am' ? 'font-abyssinica' : ''}`}>
                              {currentLanguage === 'am' ? notification.titleAmharic : notification.title}
                            </p>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                            )}
                          </div>
                          <p className={`text-xs ${isHighContrast ? 'text-gray-300' : 'text-gray-600'} mb-2 ${currentLanguage === 'am' ? 'font-abyssinica' : ''}`}>
                            {currentLanguage === 'am' ? notification.messageAmharic : notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <p className={`text-xs ${isHighContrast ? 'text-gray-400' : 'text-gray-500'}`}>
                              {notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(currentLanguage === 'am' ? notification.messageAmharic : notification.message);
                              }}
                              className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                            >
                              <span className="text-xs">🔊</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🔔</div>
                    <p className={`${isHighContrast ? 'text-gray-400' : 'text-gray-600'}`}>
                      {currentLanguage === 'am' ? 'ማሳወቂያ የለም' : 'No notifications'}
                    </p>
                  </div>
                )}
              </div>
              
              {unreadNotifications.length > 0 && (
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
                      speakText('All notifications marked as read');
                    }}
                    className="w-full px-4 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors text-sm"
                  >
                    {currentLanguage === 'am' ? 'ሁሉንም እንደተነበበ ምልክት አድርግ' : 'Mark All as Read'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main Feed */}
      <div className="px-4 py-4 space-y-4">
        {/* Progress Card */}
        <div className={`${cardClasses} p-6`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-lg font-bold ${isHighContrast ? 'text-white' : 'text-gray-900'}`}>
              {currentLanguage === 'am' ? 'የእድገት ሁኔታ' : 'Learning Progress'}
            </h2>
            <div className="flex items-center space-x-2">
              <Coffee className="w-5 h-5 text-amber-600" />
              <span className={`text-lg font-bold ${isHighContrast ? 'text-white' : 'text-gray-900'}`}>
                {student.coffeeBeans}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <ProgressCoffee 
              progress={student.progress} 
              isHighContrast={isHighContrast}
            />
          </div>
        </div>

        {/* Today's Goal Card */}
        <div className={`${cardClasses} overflow-hidden`}>
          <TodaysGoal 
            student={student}
            currentLanguage={currentLanguage}
            isHighContrast={isHighContrast}
            isTTSEnabled={isTTSEnabled}
          />
        </div>

        {/* Learning Subjects Card */}
        <div className={`${cardClasses} p-6`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-lg font-bold ${isHighContrast ? 'text-white' : 'text-gray-900'}`}>
              {currentLanguage === 'am' ? 'የትምህርት ዓይነቶች' : 'Learning Subjects'}
            </h2>
            <button className={`text-sm font-medium ${isHighContrast ? 'text-blue-400' : 'text-blue-600'} hover:underline`}>
              {currentLanguage === 'am' ? 'ሁሉንም ይመልከቱ' : 'See All'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                currentLanguage={currentLanguage}
                onSelect={() => onActivitySelect(subject.id as ActivityType)}
                isHighContrast={isHighContrast}
                isTTSEnabled={isTTSEnabled}
              />
            ))}
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className={`${cardClasses} p-6`}>
          <h2 className={`text-lg font-bold ${isHighContrast ? 'text-white' : 'text-gray-900'} mb-4`}>
            {currentLanguage === 'am' ? 'የቅርብ ጊዜ እንቅስቃሴ' : 'Recent Activity'}
          </h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-sm">✓</span>
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${isHighContrast ? 'text-white' : 'text-gray-900'}`}>
                  Completed Math Lesson
                </p>
                <p className={`text-xs ${isHighContrast ? 'text-gray-400' : 'text-gray-500'}`}>
                  2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white text-sm">📚</span>
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${isHighContrast ? 'text-white' : 'text-gray-900'}`}>
                  Read Ethiopian Story
                </p>
                <p className={`text-xs ${isHighContrast ? 'text-gray-400' : 'text-gray-500'}`}>
                  Yesterday
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Spacing */}
        <div className="h-20"></div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showSearch || showNotifications) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setShowSearch(false);
            setShowNotifications(false);
          }}
        />
      )}

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className={`fixed inset-0 z-50 ${isHighContrast ? 'bg-black' : 'bg-white'} flex flex-col`}>
          {/* Menu Header */}
          <div className={`flex items-center justify-between p-4 border-b ${isHighContrast ? 'border-gray-700' : 'border-gray-200'}`}>
            <h2 className={`text-xl font-bold ${isHighContrast ? 'text-white' : 'text-gray-800'}`}>
              {currentLanguage === 'am' ? 'ምናሌ' : 'Menu'}
            </h2>
            <button
              onClick={() => setShowMobileMenu(false)}
              className={`p-2 rounded-full ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
            >
              <X className={`w-6 h-6 ${isHighContrast ? 'text-gray-300' : 'text-gray-600'}`} />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {mobileMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  item.onClick();
                  setShowMobileMenu(false);
                }}
                className={`w-full flex items-center space-x-4 p-3 rounded-lg ${isHighContrast ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
              >
                <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center shadow-md`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <span className={`text-lg font-medium ${isHighContrast ? 'text-white' : 'text-gray-800'}`}>
                  {currentLanguage === 'am' ? item.nameAmharic : item.nameEnglish}
                </span>
                {item.id === 'notifications' && unreadNotifications.length > 0 && (
                  <div className="ml-auto px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    {unreadNotifications.length}
                  </div>
                )}
              </button>
            ))}
            {/* Logout button in mobile menu */}
            <button
              onClick={() => { onLogout(); setShowMobileMenu(false); }}
              className={`w-full flex items-center space-x-4 p-3 rounded-lg ${isHighContrast ? 'bg-gray-800 hover:bg-red-700' : 'bg-gray-100 hover:bg-red-100'} transition-colors text-red-600`}
            >
              <div className={`w-10 h-10 rounded-full ${isHighContrast ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center shadow-md`}>
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <span className={`text-lg font-medium ${isHighContrast ? 'text-white' : 'text-red-600'}`}>
                {currentLanguage === 'am' ? 'ውጣ' : 'Logout'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}