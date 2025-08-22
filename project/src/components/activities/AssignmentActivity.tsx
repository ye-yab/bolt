import React, { useState } from 'react';
import { SpeakerIcon } from '../icons/CustomIcons';
import { Upload, FileText, CheckCircle, Clock, AlertTriangle, Camera, Mic } from 'lucide-react';

interface AssignmentActivityProps {
  isHighContrast: boolean;
  isTTSEnabled: boolean;
}

interface AssignmentStep {
  id: string;
  title: string;
  titleAmharic: string;
  description: string;
  type: 'text' | 'upload' | 'drawing' | 'recording';
  completed: boolean;
  content?: string;
}

export const AssignmentActivity: React.FC<AssignmentActivityProps> = ({
  isHighContrast,
  isTTSEnabled
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [assignmentSteps, setAssignmentSteps] = useState<AssignmentStep[]>([
    {
      id: 'step-1',
      title: 'Read the Instructions',
      titleAmharic: 'መመሪያዎቹን ያንብቡ',
      description: 'Carefully read through all the assignment requirements and instructions.',
      type: 'text',
      completed: false
    },
    {
      id: 'step-2',
      title: 'Write Your Response',
      titleAmharic: 'ምላሽዎን ይጻፉ',
      description: 'Write a short essay about your favorite Ethiopian tradition.',
      type: 'text',
      completed: false
    },
    {
      id: 'step-3',
      title: 'Add a Drawing',
      titleAmharic: 'ስዕል ይጨምሩ',
      description: 'Draw or take a photo related to your chosen tradition.',
      type: 'upload',
      completed: false
    },
    {
      id: 'step-4',
      title: 'Record Your Voice',
      titleAmharic: 'ድምጽዎን ይቅዱ',
      description: 'Record yourself reading your essay in Amharic.',
      type: 'recording',
      completed: false
    }
  ]);
  const [textResponse, setTextResponse] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'draft' | 'submitted' | 'graded'>('draft');
  
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-purple-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const speakText = (text: string) => {
    if (isTTSEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'am-ET';
      speechSynthesis.speak(utterance);
    }
  };

  const completeStep = (stepIndex: number) => {
    const updatedSteps = [...assignmentSteps];
    updatedSteps[stepIndex].completed = true;
    setAssignmentSteps(updatedSteps);
    
    if (stepIndex < assignmentSteps.length - 1) {
      setCurrentStep(stepIndex + 1);
    }
    
    speakText('Step completed! Great work!');
  };

  const submitAssignment = () => {
    setSubmissionStatus('submitted');
    speakText('Assignment submitted successfully! Your teacher will review it soon.');
  };

  const startRecording = () => {
    setIsRecording(true);
    speakText('Recording started. Please read your essay.');
    
    // Simulate recording for 5 seconds
    setTimeout(() => {
      setIsRecording(false);
      completeStep(3);
      speakText('Recording completed!');
    }, 5000);
  };

  const currentStepData = assignmentSteps[currentStep];
  const completedSteps = assignmentSteps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / assignmentSteps.length) * 100;

  if (submissionStatus === 'submitted') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg text-center`}>
          <div className="text-8xl mb-6">✅</div>
          <h2 className={`text-3xl font-bold ${textColor} font-abyssinica mb-4`}>
            ተግባሩ ተላከ! (Assignment Submitted!)
          </h2>
          <p className={`text-xl ${textColor} opacity-80 mb-8`}>
            Your assignment has been successfully submitted. Your teacher will review it and provide feedback soon.
          </p>
          
          <div className="bg-green-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-green-800 mb-4">Submission Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="font-bold text-green-700">Submitted:</p>
                <p className="text-green-600">{new Date().toLocaleDateString()}</p>
              </div>
              <div>
                <p className="font-bold text-green-700">Status:</p>
                <p className="text-green-600">Under Review</p>
              </div>
              <div>
                <p className="font-bold text-green-700">Steps Completed:</p>
                <p className="text-green-600">{completedSteps}/{assignmentSteps.length}</p>
              </div>
              <div>
                <p className="font-bold text-green-700">Estimated Grade:</p>
                <p className="text-green-600">Pending</p>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => speakText('Your assignment about Ethiopian traditions has been submitted successfully. Great work!')}
            className="px-8 py-4 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2 mx-auto"
          >
            <SpeakerIcon className="w-5 h-5" />
            <span>Hear Confirmation</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Assignment Header */}
      <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={`text-2xl font-bold ${textColor} font-abyssinica`}>
              የኢትዮጵያ ባህል ተግባር (Ethiopian Culture Assignment)
            </h2>
            <p className={`text-lg ${textColor} opacity-80`}>
              Write about your favorite Ethiopian tradition
            </p>
          </div>
          <button
            onClick={() => speakText('Complete this assignment about Ethiopian traditions. Follow each step carefully.')}
            className="p-2 rounded-full bg-purple-100 hover:bg-purple-200 transition-colors"
          >
            <SpeakerIcon className="w-5 h-5" />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className={`${textColor} opacity-70`}>Progress</span>
            <span className={`${textColor} opacity-70`}>
              {completedSteps}/{assignmentSteps.length} steps
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex space-x-2 overflow-x-auto">
          {assignmentSteps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(index)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-bold transition-colors ${
                step.completed
                  ? 'bg-green-500 text-white'
                  : index === currentStep
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                {step.completed ? (
                  <CheckCircle className="w-4 h-4" />
                ) : index === currentStep ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-current" />
                )}
                <span className="text-sm">{index + 1}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Current Step Content */}
      <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg mb-6`}>
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">
            {currentStepData.type === 'text' ? '📝' :
             currentStepData.type === 'upload' ? '📤' :
             currentStepData.type === 'drawing' ? '🎨' :
             '🎤'}
          </div>
          <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-2`}>
            {currentStepData.titleAmharic}
          </h3>
          <p className={`text-xl ${textColor} opacity-80 mb-6`}>
            {currentStepData.title}
          </p>
          <p className={`text-lg ${textColor} opacity-70`}>
            {currentStepData.description}
          </p>
        </div>

        {/* Step-specific Content */}
        {currentStepData.type === 'text' && currentStep === 0 && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h4 className="font-bold text-blue-800 mb-4">Assignment Instructions:</h4>
              <ul className="space-y-2 text-blue-700">
                <li>• Choose one Ethiopian tradition that is important to you</li>
                <li>• Write 3-4 paragraphs explaining why it's meaningful</li>
                <li>• Include personal experiences or family stories</li>
                <li>• Use both Amharic and English in your writing</li>
                <li>• Add visual elements (drawings or photos)</li>
                <li>• Record yourself reading part of your essay</li>
              </ul>
            </div>
            
            <div className="text-center">
              <button
                onClick={() => completeStep(0)}
                className="px-8 py-4 rounded-xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition-colors"
              >
                I've Read the Instructions
              </button>
            </div>
          </div>
        )}

        {currentStepData.type === 'text' && currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <label className={`block text-lg font-bold ${textColor} mb-4`}>
                Write your essay about Ethiopian traditions:
              </label>
              <textarea
                value={textResponse}
                onChange={(e) => setTextResponse(e.target.value)}
                placeholder="Start writing about your favorite Ethiopian tradition... / የምትወደውን የኢትዮጵያ ባህል ስለ ጻፍ..."
                className="w-full h-64 p-4 border-2 border-gray-300 rounded-xl resize-none focus:border-purple-500 focus:outline-none text-lg"
              />
            </div>
            
            <div className="bg-yellow-50 rounded-xl p-4">
              <h4 className="font-bold text-yellow-800 mb-2">Writing Tips:</h4>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• Start with an introduction about the tradition</li>
                <li>• Explain why it's important to Ethiopian culture</li>
                <li>• Share personal experiences or family stories</li>
                <li>• Conclude with why it matters to you</li>
              </ul>
            </div>
            
            <div className="text-center">
              <button
                onClick={() => completeStep(1)}
                disabled={textResponse.length < 100}
                className={`px-8 py-4 rounded-xl font-bold transition-colors ${
                  textResponse.length >= 100
                    ? 'bg-purple-500 text-white hover:bg-purple-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Complete Writing Step
              </button>
            </div>
          </div>
        )}

        {currentStepData.type === 'upload' && (
          <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className={`text-lg ${textColor} mb-4`}>
                Upload a drawing or photo related to your chosen tradition
              </p>
              <div className="flex justify-center space-x-4">
                <button className="px-6 py-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors flex items-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Take Photo</span>
                </button>
                <button className="px-6 py-3 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Upload File</span>
                </button>
              </div>
            </div>
            
            <div className="text-center">
              <button
                onClick={() => completeStep(2)}
                className="px-8 py-4 rounded-xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition-colors"
              >
                Skip for Now (Demo)
              </button>
            </div>
          </div>
        )}

        {currentStepData.type === 'recording' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className={`w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center ${
                isRecording ? 'bg-red-500 animate-pulse' : 'bg-gray-200'
              }`}>
                <Mic className={`w-16 h-16 ${isRecording ? 'text-white' : 'text-gray-500'}`} />
              </div>
              
              <p className={`text-lg ${textColor} mb-6`}>
                {isRecording 
                  ? 'Recording... Please read your essay in Amharic'
                  : 'Click the button below to start recording'
                }
              </p>
              
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="px-8 py-4 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors flex items-center space-x-2 mx-auto"
                >
                  <Mic className="w-5 h-5" />
                  <span>Start Recording</span>
                </button>
              ) : (
                <div className="text-red-600 font-bold">
                  Recording in progress... (5 seconds)
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Submit Assignment */}
      {completedSteps === assignmentSteps.length && (
        <div className={`${cardColor} rounded-2xl p-8 border-2 shadow-lg text-center`}>
          <div className="text-6xl mb-4">🎯</div>
          <h3 className={`text-2xl font-bold ${textColor} font-abyssinica mb-4`}>
            ተግባሩን ለመላክ ዝግጁ! (Ready to Submit!)
          </h3>
          <p className={`text-lg ${textColor} opacity-80 mb-6`}>
            You've completed all the required steps. Submit your assignment for review.
          </p>
          
          <button
            onClick={submitAssignment}
            className="px-8 py-4 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors flex items-center space-x-2 mx-auto"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Submit Assignment</span>
          </button>
        </div>
      )}
    </div>
  );
};