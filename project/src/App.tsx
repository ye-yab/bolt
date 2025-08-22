import React, { useState, useEffect } from 'react';
import { ProfileSelection } from './components/ProfileSelection';
import { StudentDashboard } from './components/StudentDashboard';
import { ActivityScreen } from './components/ActivityScreen';
import { RewardCenter } from './components/RewardCenter';
import { SettingsPanel } from './components/SettingsPanel';
import { TenatCompanion } from './components/TenatCompanion';
import { CourseExplorer } from './components/CourseExplorer';
import { BookLibrary } from './components/BookLibrary';
import { AssignmentTracker } from './components/AssignmentTracker';
import { VideoLibrary } from './components/VideoLibrary';
import { useAccessibility } from './hooks/useAccessibility';
import { useOfflineStatus } from './hooks/useOfflineStatus';
import { useLanguage, Language } from './hooks/useLanguage';

export type Screen = 'profile' | 'dashboard' | 'activity' | 'rewards' | 'settings' | 'tenat' | 'courses' | 'library' | 'assignments' | 'videos';
export type ActivityType = 'math' | 'language' | 'science' | 'music' | 'quiz' | 'assignment';

export interface Student {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  progress: number;
  badges: string[];
  coffeeBeans: number;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('profile');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [currentActivity, setCurrentActivity] = useState<ActivityType | null>(null);
  const [currentQuizSubjectId, setCurrentQuizSubjectId] = useState<string | null>(null);
  const [currentCourseId, setCurrentCourseId] = useState<string | null>(null);
  const [currentBookId, setCurrentBookId] = useState<string | null>(null);
  const [currentVideoFilter, setCurrentVideoFilter] = useState<string>('all');
  const { isHighContrast, isDyslexicFont, isTTSEnabled, toggleHighContrast, toggleDyslexicFont, toggleTTS } = useAccessibility();
  const { isOffline, lastSync } = useOfflineStatus();
  const { currentLanguage, setLanguage } = useLanguage();

  const students: Student[] = [
    {
      id: '1',
      name: 'አብሳይ (Absay)',
      avatar: '👦🏾',
      grade: 'Grade 2',
      progress: 65,
      badges: ['Math Explorer', 'Story Listener'],
      coffeeBeans: 150
    },
    {
      id: '2',
      name: 'ሰላማዊት (Selamawit)',
      avatar: '👧🏾',
      grade: 'Grade 4',
      progress: 78,
      badges: ['Science Scholar', 'Team Player', 'Music Maker'],
      coffeeBeans: 240
    },
    {
      id: '3',
      name: 'ታደሰ (Tadesse)',
      avatar: '👦🏾',
      grade: 'KG',
      progress: 35,
      badges: ['First Steps'],
      coffeeBeans: 80
    }
  ];

  const handleStudentSelect = (student: Student) => {
    setSelectedStudent(student);
    setCurrentScreen('dashboard');
  };

  const handleLoginSuccess = (student: Student) => {
    setSelectedStudent(student);
    setCurrentScreen('dashboard');
  };

  const handleActivitySelect = (activity: ActivityType) => {
    setCurrentActivity(activity);
    setCurrentScreen('activity');
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
    setCurrentActivity(null);
    setCurrentQuizSubjectId(null);
  };

  const handleBackToProfile = () => {
    setCurrentScreen('profile');
    setSelectedStudent(null);
  };

  const handleQuizSelect = (subjectId: string) => {
    setCurrentActivity('quiz');
    setCurrentQuizSubjectId(subjectId);
    setCurrentScreen('activity');
  };

  const handleLogout = () => {
    setCurrentScreen('profile');
    setSelectedStudent(null);
    setCurrentActivity(null);
    setCurrentQuizSubjectId(null);
    setCurrentCourseId(null);
    setCurrentBookId(null);
  };

  const containerClasses = `
    min-h-screen transition-all duration-300 font-lato
    ${isHighContrast ? 'bg-black text-white' : 'bg-gradient-to-br from-green-50 to-yellow-50'}
    ${isDyslexicFont ? 'font-opendyslexic' : ''}
  `;

  return (
    <div className={containerClasses}>
      {currentScreen === 'profile' && (
        <ProfileSelection 
          students={students}
          onLoginSuccess={handleLoginSuccess}
          isHighContrast={isHighContrast}
          onSettingsClick={() => setCurrentScreen('settings')}
        />
      )}
      
      {currentScreen === 'dashboard' && selectedStudent && (
        <StudentDashboard 
          student={selectedStudent}
          currentLanguage={currentLanguage}
          isOffline={isOffline}
          lastSync={lastSync}
          onActivitySelect={handleActivitySelect}
          onRewardsClick={() => setCurrentScreen('rewards')}
          onTenatClick={() => setCurrentScreen('tenat')}
          onCoursesClick={() => setCurrentScreen('courses')}
          onLibraryClick={() => setCurrentScreen('library')}
          onAssignmentsClick={() => setCurrentScreen('assignments')}
          onVideosClick={() => setCurrentScreen('videos')}
          onBackClick={handleBackToProfile}
          onLogout={handleLogout}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'activity' && currentActivity && selectedStudent && (
        <ActivityScreen 
          activity={currentActivity}
          student={selectedStudent}
          currentQuizSubjectId={currentQuizSubjectId}
          onBackClick={handleBackToDashboard}
          onQuizSelect={handleQuizSelect}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'rewards' && selectedStudent && (
        <RewardCenter 
          student={selectedStudent}
          onBackClick={handleBackToDashboard}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'settings' && (
        <SettingsPanel 
          isHighContrast={isHighContrast}
          isDyslexicFont={isDyslexicFont}
          isTTSEnabled={isTTSEnabled}
          currentLanguage={currentLanguage}
          onToggleHighContrast={toggleHighContrast}
          onToggleDyslexicFont={toggleDyslexicFont}
          onToggleTTS={toggleTTS}
          onSetLanguage={setLanguage}
          onBackClick={() => setCurrentScreen('profile')}
        />
      )}
      
      {currentScreen === 'tenat' && selectedStudent && (
        <TenatCompanion 
          student={selectedStudent}
          onBackClick={handleBackToDashboard}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'courses' && selectedStudent && (
        <CourseExplorer 
          student={selectedStudent}
          onBackClick={handleBackToDashboard}
          onCourseSelect={(courseId) => {
            setCurrentCourseId(courseId);
            // Could navigate to specific course content
          }}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'library' && selectedStudent && (
        <BookLibrary 
          student={selectedStudent}
          onBackClick={handleBackToDashboard}
          onBookSelect={(bookId) => {
            setCurrentBookId(bookId);
            // Could navigate to book reader
          }}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'assignments' && selectedStudent && (
        <AssignmentTracker 
          student={selectedStudent}
          onBackClick={handleBackToDashboard}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
      
      {currentScreen === 'videos' && selectedStudent && (
        <VideoLibrary 
          student={selectedStudent}
          onBackClick={handleBackToDashboard}
          isHighContrast={isHighContrast}
          isTTSEnabled={isTTSEnabled}
        />
      )}
    </div>
  );
}

export default App;