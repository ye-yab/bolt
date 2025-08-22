import React, { useState } from 'react';
import { Student, ActivityType } from '../App';
import { ArrowLeft } from 'lucide-react';
import { InjeraFractions } from './activities/InjeraFractions';
import { BilingualStorybook } from './activities/BilingualStorybook';
import { ScienceExplorer } from './activities/ScienceExplorer';
import { TreeReadingLesson } from './activities/TreeReadingLesson';
import { VirtualKrar } from './activities/VirtualKrar';
import { QuizActivity } from './activities/QuizActivity';
import { AssignmentActivity } from './activities/AssignmentActivity';

interface ActivityScreenProps {
  activity: ActivityType;
  student: Student;
  currentQuizSubjectId: string | null;
  onBackClick: () => void;
  onQuizSelect: (subjectId: string) => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

export const ActivityScreen: React.FC<ActivityScreenProps> = ({
  activity,
  student,
  currentQuizSubjectId,
  onBackClick,
  onQuizSelect,
  isHighContrast,
  isTTSEnabled
}) => {
  const [scienceStage, setScienceStage] = useState<'reading' | 'exploration'>('reading');
  
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-green-50 to-yellow-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const getActivityComponent = () => {
    switch (activity) {
      case 'math':
        return <InjeraFractions isHighContrast={isHighContrast} isTTSEnabled={isTTSEnabled} onQuizSelect={onQuizSelect} />;
      case 'language':
        return <BilingualStorybook isHighContrast={isHighContrast} isTTSEnabled={isTTSEnabled} onQuizSelect={onQuizSelect} />;
      case 'science':
        if (scienceStage === 'reading') {
          return (
            <TreeReadingLesson 
              isHighContrast={isHighContrast} 
              isTTSEnabled={isTTSEnabled} 
              onReadingComplete={() => setScienceStage('exploration')}
            />
          );
        } else {
          return (
            <ScienceExplorer 
              isHighContrast={isHighContrast} 
              isTTSEnabled={isTTSEnabled} 
              onExplorationComplete={() => onQuizSelect('science')}
            />
          );
        }
      case 'music':
        return <VirtualKrar isHighContrast={isHighContrast} isTTSEnabled={isTTSEnabled} onQuizSelect={onQuizSelect} />;
      case 'quiz':
        return <QuizActivity isHighContrast={isHighContrast} isTTSEnabled={isTTSEnabled} subjectId={currentQuizSubjectId} />;
      case 'assignment':
        return <AssignmentActivity isHighContrast={isHighContrast} isTTSEnabled={isTTSEnabled} />;
      default:
        return null;
    }
  };

  const getActivityTitle = () => {
    switch (activity) {
      case 'math':
        return 'የእንጀራ ክፍልፋይ (Injera Fractions)';
      case 'language':
        return 'የኢትዮጵያ ታሪኮች (Ethiopian Stories)';
      case 'science':
        return scienceStage === 'reading' 
          ? 'የዛፍ ንባብ ትምህርት (Tree Reading Lesson)'
          : 'የተፈጥሮ ፍለጋ (Nature Explorer)';
      case 'music':
        return 'ክራር ይጫወቱ (Play the Krar)';
      case 'quiz':
        return 'ፈተና (Interactive Quiz)';
      case 'assignment':
        return 'ተግባር (Assignment)';
      default:
        return 'Activity';
    }
  };

  const handleBackClick = () => {
    // Handle multi-stage activities
    if (activity === 'science' && scienceStage === 'exploration') {
      setScienceStage('reading');
      return;
    }
    
    // Reset science stage when leaving science activity
    if (activity === 'science') {
      setScienceStage('reading');
    }
    
    onBackClick();
  };

  return (
    <div className={`min-h-screen ${bgColor} px-2 sm:px-0`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 sm:p-6 mb-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBackClick}
            className={`p-2 sm:p-3 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform shadow-lg`}
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
          </button>
          <div>
            <h1 className={`text-lg sm:text-xl lg:text-2xl font-bold ${textColor} font-abyssinica`}>
              {getActivityTitle()}
            </h1>
            <p className={`text-xs sm:text-sm ${textColor} opacity-60`}>
              {student.name} - {student.grade}
              {activity === 'science' && (
                <span className="ml-2 px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                  Stage {scienceStage === 'reading' ? '1' : '2'} of 2
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Activity Content */}
      <div className="px-4 sm:px-6">
        {getActivityComponent()}
      </div>
    </div>
  );
};