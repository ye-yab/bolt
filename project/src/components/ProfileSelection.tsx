import React, { useState } from 'react';
import { Student } from '../App';
import { PinEntry } from './PinEntry';
import { SettingsIcon } from './icons/CustomIcons';
import { User, GraduationCap } from 'lucide-react';

interface ProfileSelectionProps {
  students: Student[];
  onLoginSuccess: (student: Student) => void;
  isHighContrast: boolean;
  onSettingsClick: () => void;
}

export const ProfileSelection: React.FC<ProfileSelectionProps> = ({
  students,
  onLoginSuccess,
  isHighContrast,
  onSettingsClick
}) => {
  const [selectedGrade, setSelectedGrade] = useState<string>('');
  const [studentId, setStudentId] = useState<string>('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showPinEntry, setShowPinEntry] = useState(false);
  const [error, setError] = useState<string>('');

  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-green-100 to-yellow-100';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  // Static list of all available grades
  const availableGrades = [
    'Pre-KG',
    'KG', 
    'Grade 1',
    'Grade 2', 
    'Grade 3',
    'Grade 4',
    'Grade 5',
    'Grade 6'
  ];

  const handleLogin = () => {
    setError('');
    
    if (!selectedGrade) {
      setError('Please select your grade');
      return;
    }
    
    if (!studentId.trim()) {
      setError('Please enter your Student ID');
      return;
    }
    
    // Find student by grade and ID
    const student = students.find(s => 
      s.grade === selectedGrade && s.id === studentId.trim()
    );
    
    if (!student) {
      setError('Student not found. Please check your grade and Student ID.');
      return;
    }
    
    setSelectedStudent(student);
    setShowPinEntry(true);
  };

  const handlePinSuccess = () => {
    if (selectedStudent) {
      onLoginSuccess(selectedStudent);
    }
    setShowPinEntry(false);
  };

  const handlePinCancel = () => {
    setShowPinEntry(false);
    setSelectedStudent(null);
  };

  return (
    <div className={`min-h-screen ${bgColor} p-4 sm:p-6`}>
      <div className="max-w-4xl mx-auto px-2 sm:px-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <img 
              src="https://ik.imagekit.io/qvgucgmsq/Untitled%20design_20250724_162700_0000.png?updatedAt=1753893471144" 
              alt="Learning Cloud Logo" 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" />
            <div>
              <h1 className={`text-2xl sm:text-3xl font-bold ${textColor} font-abyssinica`}>
                የመማሪያ ደመና
              </h1>
              <p className={`text-lg sm:text-xl ${textColor} opacity-80`}>
                Learning Cloud
              </p>
            </div>
          </div>
          <button
            onClick={onSettingsClick}
            className={`p-2 sm:p-3 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform shadow-lg`}
          >
            <SettingsIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600" />
          </button>
        </div>

        {/* Login Form */}
        <div className={`${cardColor} rounded-2xl p-4 sm:p-8 border-2 shadow-lg`}>
          {/* Form Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🎓</div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${textColor} font-abyssinica mb-2`}>
              ወደ መማሪያ ደመና ይግቡ
            </h2>
            <p className={`text-lg sm:text-xl ${textColor} opacity-80 mb-2`}>
              Login to Learning Cloud
            </p>
          </div>
          {/* Grade Selection */}
          {/* Login Form Fields */}
          <div className="max-w-md mx-auto space-y-4 sm:space-y-6">
            {/* Grade Selection */}
            <div>
              <label className={`block text-base sm:text-lg font-bold ${textColor} mb-2 sm:mb-3 font-abyssinica`}>
                ክፍል ይምረጡ (Select Grade)
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className={`w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 border-2 rounded-xl text-base sm:text-lg focus:border-green-500 focus:outline-none ${
                    isHighContrast ? 'bg-gray-700 border-white text-white' : 'bg-white border-gray-300'
                  }`}
                >
                  <option value="">Select your grade...</option>
                  {availableGrades.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Student ID Input */}
            <div>
              <label className={`block text-base sm:text-lg font-bold ${textColor} mb-2 sm:mb-3 font-abyssinica`}>
                የተማሪ መለያ (Student ID)
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="Enter your Student ID..."
                  className={`w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 border-2 rounded-xl text-base sm:text-lg focus:border-green-500 focus:outline-none ${
                    isHighContrast ? 'bg-gray-700 border-white text-white placeholder-gray-400' : 'bg-white border-gray-300'
                  }`}
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border-2 border-red-300 rounded-xl p-3 sm:p-4 text-center">
                <p className="text-red-700 font-bold text-sm sm:text-base">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              className="w-full py-3 sm:py-4 px-6 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg sm:text-xl rounded-xl hover:from-green-600 hover:to-blue-600 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              ግባ (Login)
            </button>

            {/* Demo Info */}
            <div className="bg-blue-50 rounded-xl p-3 sm:p-4 text-center">
              <p className="text-blue-800 font-bold mb-2 text-sm sm:text-base">Demo Information:</p>
              <div className="text-xs sm:text-sm text-blue-700 space-y-1">
                <p>Student IDs: 1, 2, 3</p>
                <p>PIN: 1234</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PIN Entry Modal */}
      {showPinEntry && selectedStudent && (
        <PinEntry
          student={selectedStudent}
          onSuccess={handlePinSuccess}
          onCancel={handlePinCancel}
          isHighContrast={isHighContrast}
        />
      )}
    </div>
  );
};