import React, { useState } from 'react';
import { Student } from '../App';
import { ArrowLeft, Play, Clock, BookOpen, Filter } from 'lucide-react';
import { SpeakerIcon } from './icons/CustomIcons';

interface VideoLibraryProps {
  student: Student;
  onBackClick: () => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface Video {
  id: string;
  title: string;
  titleAmharic: string;
  description: string;
  descriptionAmharic: string;
  embedUrl: string;
  courseId: string;
  courseName: string;
  courseNameAmharic: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  ageGroup: string;
}

export const VideoLibrary: React.FC<VideoLibraryProps> = ({
  student,
  onBackClick,
  isHighContrast,
  isTTSEnabled
}) => {
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-purple-50 to-pink-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-purple-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  // Sample curated educational videos organized by course
  const videos: Video[] = [
    // Mathematics Videos
    {
      id: 'math-counting-1',
      title: 'Counting with Ethiopian Coffee Beans',
      titleAmharic: 'በቡና ፍሬ መቁጠር',
      description: 'Learn to count from 1 to 20 using traditional Ethiopian coffee beans',
      descriptionAmharic: 'በባህላዊ የኢትዮጵያ ቡና ፍሬዎች ከ1 እስከ 20 መቁጠርን ይማሩ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'math',
      courseName: 'Mathematics',
      courseNameAmharic: 'ሂሳብ',
      duration: '5:30',
      difficulty: 'beginner',
      thumbnail: '🔢',
      ageGroup: 'Pre-KG to Grade 2'
    },
    {
      id: 'math-fractions-1',
      title: 'Injera Fractions Made Easy',
      titleAmharic: 'ቀላል የእንጀራ ክፍልፋይ',
      description: 'Understanding fractions using injera - Ethiopia\'s traditional bread',
      descriptionAmharic: 'በእንጀራ - የኢትዮጵያ ባህላዊ እንጀራ በመጠቀም ክፍልፋዮችን መረዳት',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'math',
      courseName: 'Mathematics',
      courseNameAmharic: 'ሂሳብ',
      duration: '8:15',
      difficulty: 'intermediate',
      thumbnail: '🥞',
      ageGroup: 'Grade 2 to Grade 4'
    },
    
    // Language Videos
    {
      id: 'lang-alphabet-1',
      title: 'Amharic Alphabet Song',
      titleAmharic: 'የአማርኛ ፊደል ዘፈን',
      description: 'Learn the Amharic fidel characters through music and rhythm',
      descriptionAmharic: 'በሙዚቃ እና በምት የአማርኛ ፊደል ቁምፊዎችን ይማሩ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'language',
      courseName: 'Amharic Language',
      courseNameAmharic: 'አማርኛ',
      duration: '6:45',
      difficulty: 'beginner',
      thumbnail: '📝',
      ageGroup: 'Pre-KG to Grade 3'
    },
    {
      id: 'lang-storytelling-1',
      title: 'Ethiopian Folktales: The Clever Hare',
      titleAmharic: 'የኢትዮጵያ ተረቶች፡ ብልህ ጥንቸል',
      description: 'Traditional Ethiopian story teaching wisdom and problem-solving',
      descriptionAmharic: 'ጥበብን እና ችግር መፍታትን የሚያስተምር ባህላዊ የኢትዮጵያ ታሪክ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'language',
      courseName: 'Amharic Language',
      courseNameAmharic: 'አማርኛ',
      duration: '12:20',
      difficulty: 'intermediate',
      thumbnail: '🐰',
      ageGroup: 'Grade 1 to Grade 6'
    },
    
    // Science Videos
    {
      id: 'science-animals-1',
      title: 'Ethiopian Wildlife Safari',
      titleAmharic: 'የኢትዮጵያ የዱር እንስሳት ሳፋሪ',
      description: 'Explore the amazing animals found in Ethiopian national parks',
      descriptionAmharic: 'በኢትዮጵያ ብሔራዊ ፓርኮች ውስጥ የሚገኙትን አስደናቂ እንስሳት ያስሱ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'science',
      courseName: 'Science',
      courseNameAmharic: 'ሳይንስ',
      duration: '10:30',
      difficulty: 'beginner',
      thumbnail: '🦁',
      ageGroup: 'Pre-KG to Grade 4'
    },
    {
      id: 'science-plants-1',
      title: 'Ethiopian Trees and Their Uses',
      titleAmharic: 'የኢትዮጵያ ዛፎች እና አጠቃቀማቸው',
      description: 'Learn about indigenous Ethiopian trees and their traditional uses',
      descriptionAmharic: 'ስለ ኢትዮጵያ ተወላጅ ዛፎች እና ባህላዊ አጠቃቀማቸው ይማሩ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'science',
      courseName: 'Science',
      courseNameAmharic: 'ሳይንስ',
      duration: '9:15',
      difficulty: 'intermediate',
      thumbnail: '🌳',
      ageGroup: 'Grade 3 to Grade 6'
    },
    
    // Music Videos
    {
      id: 'music-krar-1',
      title: 'Playing the Ethiopian Krar',
      titleAmharic: 'የኢትዮጵያ ክራር መጫወት',
      description: 'Introduction to Ethiopia\'s traditional string instrument',
      descriptionAmharic: 'የኢትዮጵያ ባህላዊ የገመድ መሳሪያ መግቢያ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'music',
      courseName: 'Music',
      courseNameAmharic: 'ሙዚቃ',
      duration: '7:45',
      difficulty: 'beginner',
      thumbnail: '🎵',
      ageGroup: 'Grade 1 to Grade 6'
    },
    {
      id: 'music-traditional-1',
      title: 'Ethiopian Traditional Dances',
      titleAmharic: 'የኢትዮጵያ ባህላዊ ዳንሶች',
      description: 'Learn basic steps of traditional Ethiopian cultural dances',
      descriptionAmharic: 'የባህላዊ የኢትዮጵያ ባህላዊ ዳንሶች መሰረታዊ እርምጃዎችን ይማሩ',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual educational video
      courseId: 'music',
      courseName: 'Music',
      courseNameAmharic: 'ሙዚቃ',
      duration: '11:00',
      difficulty: 'intermediate',
      thumbnail: '💃🏾',
      ageGroup: 'Grade 2 to Grade 6'
    }
  ];

  const courses = [
    { id: 'all', name: 'All Videos', nameAmharic: 'ሁሉም ቪዲዮዎች' },
    { id: 'math', name: 'Mathematics', nameAmharic: 'ሂሳብ' },
    { id: 'language', name: 'Language', nameAmharic: 'ቋንቋ' },
    { id: 'science', name: 'Science', nameAmharic: 'ሳይንስ' },
    { id: 'music', name: 'Music', nameAmharic: 'ሙዚቃ' }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const filteredVideos = selectedCourse === 'all' 
    ? videos 
    : videos.filter(video => video.courseId === selectedCourse);

  const getDifficultyColor = (difficulty: Video['difficulty']) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Video Player Modal
  const VideoPlayer = ({ video }: { video: Video }) => (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-2`}>
              {video.titleAmharic}
            </h3>
            <p className={`text-xl ${textColor} opacity-80`}>
              {video.title}
            </p>
          </div>
          <button
            onClick={() => setSelectedVideo(null)}
            className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
          >
            ✕
          </button>
        </div>
        
        {/* Video Embed */}
        <div className="aspect-video mb-4 rounded-xl overflow-hidden">
          <iframe
            src={video.embedUrl}
            title={video.title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        
        {/* Video Info */}
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className={`px-3 py-1 rounded-full text-sm font-bold border ${getDifficultyColor(video.difficulty)}`}>
              {video.difficulty}
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className={`text-sm ${textColor} opacity-70`}>{video.duration}</span>
            </div>
            <span className={`text-sm ${textColor} opacity-70`}>{video.ageGroup}</span>
          </div>
          
          <div>
            <p className={`${textColor} font-abyssinica mb-2`}>
              {video.descriptionAmharic}
            </p>
            <p className={`${textColor} opacity-80`}>
              {video.description}
            </p>
          </div>
          
          <button
            onClick={() => speakText(`${video.titleAmharic}. ${video.descriptionAmharic}`)}
            className="px-6 py-3 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2"
          >
            <SpeakerIcon className="w-5 h-5" />
            <span>Read Description</span>
          </button>
        </div>
      </div>
    </div>
  );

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
                የቪዲዮ ቤተ-መጽሐፍት (Video Library)
              </h1>
              <p className={`text-lg ${textColor} opacity-60`}>
                {student.name}'s Educational Videos
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 transition-colors"
            >
              <Filter className="w-6 h-6" />
            </button>
            <button
              onClick={() => speakText('Welcome to your video library! Choose educational videos organized by subject.')}
              className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 transition-colors"
            >
              <SpeakerIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Course Filter */}
        <div className={`${showFilters ? 'block' : 'hidden'} mb-8`}>
          <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica mb-4`}>
              ኮርስ ይምረጡ (Filter by Course)
            </h3>
            <div className="flex flex-wrap gap-3">
              {courses.map((course) => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourse(course.id)}
                  className={`px-6 py-3 rounded-xl font-bold transition-colors ${
                    selectedCourse === course.id
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <span className="font-abyssinica">{course.nameAmharic}</span>
                  <br />
                  <span className="text-sm opacity-80">{course.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105`}
              onClick={() => setSelectedVideo(video)}
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">{video.thumbnail}</div>
                <h3 className={`text-xl font-bold ${textColor} mb-2 font-abyssinica`}>
                  {video.titleAmharic}
                </h3>
                <p className={`text-lg ${textColor} opacity-80 mb-2`}>
                  {video.title}
                </p>
                <p className={`text-sm ${textColor} opacity-70 mb-4`}>
                  {video.courseNameAmharic} • {video.duration}
                </p>
              </div>

              {/* Video Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(video.difficulty)}`}>
                    {video.difficulty}
                  </div>
                  <span className={`text-xs ${textColor} opacity-70`}>
                    {video.ageGroup}
                  </span>
                </div>
                
                <p className={`text-sm ${textColor} opacity-80 line-clamp-2`}>
                  {video.descriptionAmharic}
                </p>
                
                <div className="flex items-center justify-center pt-2">
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-100 hover:bg-purple-200 transition-colors">
                    <Play className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-bold text-purple-600">Watch Video</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredVideos.length === 0 && (
          <div className={`${cardColor} rounded-2xl p-12 border-2 shadow-lg text-center`}>
            <div className="text-6xl mb-4">📹</div>
            <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
              ምንም ቪዲዮ አልተገኘም (No Videos Found)
            </h3>
            <p className={`text-lg ${textColor} opacity-80`}>
              No videos available for the selected course. Try selecting a different course.
            </p>
          </div>
        )}
      </div>

      {/* Video Player Modal */}
      {selectedVideo && <VideoPlayer video={selectedVideo} />}
    </div>
  );
};