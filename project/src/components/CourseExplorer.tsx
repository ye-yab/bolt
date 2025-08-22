import React, { useState } from 'react';
import { Student } from '../App';
import { ArrowLeft, Play, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { SpeakerIcon } from './icons/CustomIcons';

interface CourseExplorerProps {
  student: Student;
  onBackClick: () => void;
  onCourseSelect: (courseId: string) => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface Course {
  id: string;
  title: string;
  titleAmharic: string;
  description: string;
  icon: string;
  progress: 'not-started' | 'in-progress' | 'struggling' | 'completed';
  lessons: number;
  completedLessons: number;
  teacherNote?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
}

export const CourseExplorer: React.FC<CourseExplorerProps> = ({
  student,
  onBackClick,
  onCourseSelect,
  isHighContrast,
  isTTSEnabled
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'math' | 'language' | 'science' | 'culture'>('all');
  
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-blue-50 to-purple-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-blue-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const courses: Course[] = [
    {
      id: 'math-basics',
      title: 'Basic Mathematics',
      titleAmharic: 'መሰረታዊ ሂሳብ',
      description: 'Learn counting, addition, and subtraction with Ethiopian cultural examples',
      icon: '🧮',
      progress: 'in-progress',
      lessons: 12,
      completedLessons: 7,
      teacherNote: 'Great progress! Keep practicing with the injera fractions.',
      difficulty: 'beginner',
      estimatedTime: '2 weeks'
    },
    {
      id: 'amharic-reading',
      title: 'Amharic Reading',
      titleAmharic: 'አማርኛ ንባብ',
      description: 'Master Amharic letters and reading comprehension',
      icon: '📝',
      progress: 'completed',
      lessons: 15,
      completedLessons: 15,
      teacherNote: 'Excellent work! You\'ve mastered all the fidel characters.',
      difficulty: 'beginner',
      estimatedTime: '3 weeks'
    },
    {
      id: 'english-basics',
      title: 'English Fundamentals',
      titleAmharic: 'የእንግሊዝኛ መሰረት',
      description: 'Learn English alphabet, basic words, and simple sentences',
      icon: '🔤',
      progress: 'struggling',
      lessons: 10,
      completedLessons: 3,
      teacherNote: 'Don\'t worry! English takes time. Let\'s practice together.',
      difficulty: 'beginner',
      estimatedTime: '4 weeks'
    },
    {
      id: 'ethiopian-history',
      title: 'Ethiopian Heritage',
      titleAmharic: 'የኢትዮጵያ ቅርስ',
      description: 'Discover the rich history and culture of Ethiopia',
      icon: '🏛️',
      progress: 'not-started',
      lessons: 8,
      completedLessons: 0,
      teacherNote: 'Ready to explore our beautiful heritage?',
      difficulty: 'intermediate',
      estimatedTime: '2 weeks'
    },
    {
      id: 'nature-science',
      title: 'Nature & Environment',
      titleAmharic: 'ተፈጥሮ እና አካባቢ',
      description: 'Learn about Ethiopian wildlife, plants, and ecosystems',
      icon: '🌿',
      progress: 'in-progress',
      lessons: 14,
      completedLessons: 5,
      teacherNote: 'Your tree identification skills are improving!',
      difficulty: 'intermediate',
      estimatedTime: '3 weeks'
    },
    {
      id: 'traditional-music',
      title: 'Ethiopian Music',
      titleAmharic: 'የኢትዮጵያ ሙዚቃ',
      description: 'Learn traditional instruments and songs',
      icon: '🎵',
      progress: 'not-started',
      lessons: 6,
      completedLessons: 0,
      teacherNote: 'Let\'s make beautiful music together!',
      difficulty: 'beginner',
      estimatedTime: '2 weeks'
    }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const getProgressIcon = (progress: Course['progress']) => {
    switch (progress) {
      case 'not-started':
        return '☁️';
      case 'in-progress':
        return '🌤️';
      case 'struggling':
        return '⛈️';
      case 'completed':
        return '☀️';
      default:
        return '☁️';
    }
  };

  const getProgressColor = (progress: Course['progress']) => {
    switch (progress) {
      case 'not-started':
        return 'text-gray-500';
      case 'in-progress':
        return 'text-blue-500';
      case 'struggling':
        return 'text-red-500';
      case 'completed':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  const filteredCourses = courses.filter(course => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'math') return course.id.includes('math');
    if (selectedCategory === 'language') return course.id.includes('amharic') || course.id.includes('english');
    if (selectedCategory === 'science') return course.id.includes('nature');
    if (selectedCategory === 'culture') return course.id.includes('history') || course.id.includes('music');
    return true;
  });

  return (
    <div className={`min-h-screen ${bgColor} p-6`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackClick}
              className={`p-2 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform`}
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className={`text-3xl font-bold ${textColor} font-abyssinica`}>
                የኮርስ ፍለጋ (Course Explorer)
              </h1>
              <p className={`text-lg ${textColor} opacity-60`}>
                {student.name}'s Learning Journey
              </p>
            </div>
          </div>
          <button
            onClick={() => speakText('Welcome to your course explorer! Choose a subject to start learning.')}
            className="p-3 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors"
          >
            <SpeakerIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { id: 'all', label: 'All Courses', amharic: 'ሁሉም ኮርሶች' },
            { id: 'math', label: 'Mathematics', amharic: 'ሂሳብ' },
            { id: 'language', label: 'Languages', amharic: 'ቋንቋዎች' },
            { id: 'science', label: 'Science', amharic: 'ሳይንስ' },
            { id: 'culture', label: 'Culture', amharic: 'ባህል' }
          ].map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id as any)}
              className={`px-6 py-3 rounded-xl font-bold transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <span className="font-abyssinica">{category.amharic}</span>
              <br />
              <span className="text-sm opacity-80">{category.label}</span>
            </button>
          ))}
        </div>

        {/* Progress Overview */}
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-8`}>
          <h2 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
            የእድገት ማጠቃለያ (Progress Overview)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl mb-2">☀️</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {courses.filter(c => c.progress === 'completed').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🌤️</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {courses.filter(c => c.progress === 'in-progress').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>In Progress</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⛈️</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {courses.filter(c => c.progress === 'struggling').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Need Help</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">☁️</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {courses.filter(c => c.progress === 'not-started').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Not Started</div>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105`}
              onClick={() => onCourseSelect(course.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{course.icon}</div>
                <div className={`text-2xl ${getProgressColor(course.progress)}`}>
                  {getProgressIcon(course.progress)}
                </div>
              </div>
              
              <h3 className={`text-xl font-bold ${textColor} mb-2 font-abyssinica`}>
                {course.titleAmharic}
              </h3>
              <p className={`text-lg ${textColor} opacity-80 mb-2`}>
                {course.title}
              </p>
              <p className={`text-sm ${textColor} opacity-70 mb-4`}>
                {course.description}
              </p>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className={`${textColor} opacity-70`}>Progress</span>
                  <span className={`${textColor} opacity-70`}>
                    {course.completedLessons}/{course.lessons}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      course.progress === 'completed' ? 'bg-green-500' :
                      course.progress === 'struggling' ? 'bg-red-500' :
                      course.progress === 'in-progress' ? 'bg-blue-500' :
                      'bg-gray-400'
                    }`}
                    style={{ width: `${(course.completedLessons / course.lessons) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Teacher Note */}
              {course.teacherNote && (
                <div className="bg-yellow-50 rounded-lg p-3 mb-4">
                  <div className="flex items-start space-x-2">
                    <div className="text-lg">👩🏾‍🏫</div>
                    <div>
                      <p className="text-sm text-gray-700 font-bold mb-1">Teacher's Note:</p>
                      <p className="text-sm text-gray-600">{course.teacherNote}</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(course.teacherNote!);
                        }}
                        className="mt-2 p-1 rounded-full bg-yellow-200 hover:bg-yellow-300 transition-colors"
                      >
                        <SpeakerIcon className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Course Info */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className={`${textColor} opacity-70`}>{course.estimatedTime}</span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                  course.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                  course.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {course.difficulty}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};