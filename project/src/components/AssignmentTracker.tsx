import React, { useState } from 'react';
import { Student } from '../App';
import { ArrowLeft, Calendar, CheckCircle, Clock, AlertTriangle, Bell, BellOff } from 'lucide-react';
import { SpeakerIcon } from './icons/CustomIcons';

interface AssignmentTrackerProps {
  student: Student;
  onBackClick: () => void;
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface Assignment {
  id: string;
  title: string;
  titleAmharic: string;
  subject: string;
  description: string;
  dueDate: Date;
  dueDateEthiopian: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  priority: 'low' | 'medium' | 'high';
  estimatedTime: string;
  instructions: string[];
  attachments?: string[];
  grade?: number;
  feedback?: string;
  parentNotified: boolean;
}

export const AssignmentTracker: React.FC<AssignmentTrackerProps> = ({
  student,
  onBackClick,
  isHighContrast,
  isTTSEnabled
}) => {
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'pending' | 'submitted' | 'graded' | 'overdue'>('all');
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [parentNotifications, setParentNotifications] = useState(true);
  
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-rose-50 to-pink-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-rose-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const assignments: Assignment[] = [
    {
      id: 'math-fractions',
      title: 'Injera Fractions Practice',
      titleAmharic: 'የእንጀራ ክፍልፋይ ልምምድ',
      subject: 'Mathematics',
      description: 'Complete the injera fraction exercises and submit your work.',
      dueDate: new Date('2025-01-20'),
      dueDateEthiopian: 'ጥር 12, 2017 ዓ.ም.',
      status: 'pending',
      priority: 'high',
      estimatedTime: '30 minutes',
      instructions: [
        'Complete all 10 fraction problems',
        'Show your work for each problem',
        'Use the injera visual aids provided',
        'Submit before the due date'
      ],
      parentNotified: true
    },
    {
      id: 'amharic-story',
      title: 'Write an Ethiopian Folktale',
      titleAmharic: 'የኢትዮጵያ ተረት ጻፍ',
      subject: 'Amharic Language',
      description: 'Create your own Ethiopian folktale using traditional elements.',
      dueDate: new Date('2025-01-25'),
      dueDateEthiopian: 'ጥር 17, 2017 ዓ.ም.',
      status: 'submitted',
      priority: 'medium',
      estimatedTime: '45 minutes',
      instructions: [
        'Choose traditional Ethiopian characters',
        'Include a moral lesson',
        'Write in both Amharic and English',
        'Add illustrations if possible'
      ],
      parentNotified: true
    },
    {
      id: 'science-trees',
      title: 'Ethiopian Tree Research',
      titleAmharic: 'የኢትዮጵያ ዛፍ ምርምር',
      subject: 'Science',
      description: 'Research and present information about three Ethiopian trees.',
      dueDate: new Date('2025-01-15'),
      dueDateEthiopian: 'ጥር 7, 2017 ዓ.ም.',
      status: 'graded',
      priority: 'medium',
      estimatedTime: '1 hour',
      instructions: [
        'Choose three different Ethiopian trees',
        'Research their uses and characteristics',
        'Create a presentation',
        'Include pictures or drawings'
      ],
      grade: 95,
      feedback: 'Excellent research! Your presentation about the Wanza tree was particularly detailed.',
      parentNotified: true
    },
    {
      id: 'english-vocabulary',
      title: 'English Vocabulary Quiz',
      titleAmharic: 'የእንግሊዝኛ ቃላት ፈተና',
      subject: 'English',
      description: 'Study the vocabulary list and prepare for the quiz.',
      dueDate: new Date('2025-01-12'),
      dueDateEthiopian: 'ጥር 4, 2017 ዓ.ም.',
      status: 'overdue',
      priority: 'high',
      estimatedTime: '20 minutes',
      instructions: [
        'Study all 20 vocabulary words',
        'Practice spelling and pronunciation',
        'Complete the online quiz',
        'Ask for help if needed'
      ],
      parentNotified: true
    },
    {
      id: 'culture-project',
      title: 'Ethiopian Cultural Heritage',
      titleAmharic: 'የኢትዮጵያ ባህላዊ ቅርስ',
      subject: 'Cultural Studies',
      description: 'Create a project about Ethiopian cultural heritage sites.',
      dueDate: new Date('2025-02-01'),
      dueDateEthiopian: 'ጥር 24, 2017 ዓ.ም.',
      status: 'pending',
      priority: 'low',
      estimatedTime: '2 hours',
      instructions: [
        'Choose one heritage site (Lalibela, Axum, etc.)',
        'Research its history and significance',
        'Create a visual presentation',
        'Present to the class'
      ],
      parentNotified: false
    }
  ];

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const getStatusIcon = (status: Assignment['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'submitted':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'graded':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'overdue':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusEmoji = (status: Assignment['status']) => {
    switch (status) {
      case 'pending':
        return '📅';
      case 'submitted':
        return '✅';
      case 'graded':
        return '✅';
      case 'overdue':
        return '⚠️';
      default:
        return '📅';
    }
  };

  const getPriorityColor = (priority: Assignment['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredAssignments = assignments.filter(assignment => {
    if (selectedStatus === 'all') return true;
    return assignment.status === selectedStatus;
  });

  const toggleParentNotification = (assignmentId: string) => {
    // In a real app, this would update the backend
    const assignment = assignments.find(a => a.id === assignmentId);
    if (assignment) {
      assignment.parentNotified = !assignment.parentNotified;
      speakText(assignment.parentNotified ? 'Parent notification enabled' : 'Parent notification disabled');
    }
  };

  const AssignmentDetail = ({ assignment }: { assignment: Assignment }) => (
    <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className={`text-2xl font-bold ${textColor} mb-2 font-abyssinica`}>
            {assignment.titleAmharic}
          </h3>
          <p className={`text-xl ${textColor} opacity-80 mb-2`}>
            {assignment.title}
          </p>
          <p className={`text-sm ${textColor} opacity-70 mb-4`}>
            {assignment.subject} • {assignment.estimatedTime}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {getStatusIcon(assignment.status)}
          <button
            onClick={() => toggleParentNotification(assignment.id)}
            className={`p-2 rounded-full transition-colors ${
              assignment.parentNotified 
                ? 'bg-green-100 hover:bg-green-200 text-green-600' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
          >
            {assignment.parentNotified ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Due Date */}
        <div className="flex items-center space-x-3">
          <Calendar className="w-5 h-5 text-gray-500" />
          <div>
            <p className={`font-bold ${textColor}`}>Due Date</p>
            <p className={`text-sm ${textColor} opacity-70`}>
              {assignment.dueDateEthiopian} ({assignment.dueDate.toLocaleDateString()})
            </p>
          </div>
        </div>

        {/* Description */}
        <div>
          <p className={`font-bold ${textColor} mb-2`}>Description</p>
          <p className={`${textColor} opacity-80`}>{assignment.description}</p>
        </div>

        {/* Instructions */}
        <div>
          <p className={`font-bold ${textColor} mb-2`}>Instructions</p>
          <ul className="space-y-2">
            {assignment.instructions.map((instruction, index) => (
              <li key={index} className={`flex items-start space-x-2 ${textColor} opacity-80`}>
                <span className="text-blue-500 font-bold">{index + 1}.</span>
                <span>{instruction}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Grade and Feedback */}
        {assignment.status === 'graded' && assignment.grade && (
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="font-bold text-green-800">Grade: {assignment.grade}%</p>
            </div>
            {assignment.feedback && (
              <p className="text-green-700">{assignment.feedback}</p>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4">
          {assignment.status === 'pending' && (
            <button className="px-6 py-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors">
              Start Assignment
            </button>
          )}
          
          <button
            onClick={() => speakText(`${assignment.titleAmharic}. ${assignment.description}`)}
            className="px-6 py-3 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2"
          >
            <SpeakerIcon className="w-5 h-5" />
            <span>Read Aloud</span>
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
                የተግባር መከታተያ (Assignment Tracker)
              </h1>
              <p className={`text-lg ${textColor} opacity-60`}>
                {student.name}'s Assignments
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setParentNotifications(!parentNotifications)}
              className={`p-3 rounded-full transition-colors ${
                parentNotifications 
                  ? 'bg-green-100 hover:bg-green-200 text-green-600' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
              }`}
            >
              {parentNotifications ? <Bell className="w-6 h-6" /> : <BellOff className="w-6 h-6" />}
            </button>
            <button
              onClick={() => speakText('Welcome to your assignment tracker! Stay organized and never miss a deadline.')}
              className="p-3 rounded-full bg-rose-100 hover:bg-rose-200 transition-colors"
            >
              <SpeakerIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Status Overview */}
        <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-8`}>
          <h2 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
            የተግባር ማጠቃለያ (Assignment Overview)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl mb-2">📅</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {assignments.filter(a => a.status === 'pending').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Pending</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">✅</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {assignments.filter(a => a.status === 'submitted').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Submitted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⭐</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {assignments.filter(a => a.status === 'graded').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Graded</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⚠️</div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {assignments.filter(a => a.status === 'overdue').length}
              </div>
              <div className={`text-sm ${textColor} opacity-60`}>Overdue</div>
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { id: 'all', label: 'All Assignments', amharic: 'ሁሉም ተግባራት' },
            { id: 'pending', label: 'Pending', amharic: 'በመጠባበቅ ላይ' },
            { id: 'submitted', label: 'Submitted', amharic: 'የተላኩ' },
            { id: 'graded', label: 'Graded', amharic: 'የተመረቁ' },
            { id: 'overdue', label: 'Overdue', amharic: 'ጊዜያቸው ያለፈ' }
          ].map((status) => (
            <button
              key={status.id}
              onClick={() => setSelectedStatus(status.id as any)}
              className={`px-6 py-3 rounded-xl font-bold transition-colors ${
                selectedStatus === status.id
                  ? 'bg-rose-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <span className="font-abyssinica">{status.amharic}</span>
              <br />
              <span className="text-sm opacity-80">{status.label}</span>
            </button>
          ))}
        </div>

        {/* Assignments List */}
        <div className="space-y-6">
          {filteredAssignments.map((assignment) => (
            <div key={assignment.id}>
              <div
                className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105`}
                onClick={() => setSelectedAssignment(selectedAssignment?.id === assignment.id ? null : assignment)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="text-2xl">{getStatusEmoji(assignment.status)}</div>
                      <div>
                        <h3 className={`text-xl font-bold ${textColor} font-abyssinica`}>
                          {assignment.titleAmharic}
                        </h3>
                        <p className={`text-lg ${textColor} opacity-80`}>
                          {assignment.title}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold border ${getPriorityColor(assignment.priority)}`}>
                        {assignment.priority} priority
                      </span>
                      <span className={`text-sm ${textColor} opacity-70`}>
                        {assignment.subject}
                      </span>
                      <span className={`text-sm ${textColor} opacity-70`}>
                        Due: {assignment.dueDateEthiopian}
                      </span>
                    </div>
                    
                    <p className={`${textColor} opacity-80`}>
                      {assignment.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(assignment.status)}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleParentNotification(assignment.id);
                      }}
                      className={`p-2 rounded-full transition-colors ${
                        assignment.parentNotified 
                          ? 'bg-green-100 hover:bg-green-200 text-green-600' 
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                      }`}
                    >
                      {assignment.parentNotified ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
              
              {selectedAssignment?.id === assignment.id && (
                <div className="mt-4">
                  <AssignmentDetail assignment={assignment} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};