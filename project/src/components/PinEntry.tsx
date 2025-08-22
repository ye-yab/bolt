import React, { useState } from 'react';
import { Student } from '../App';
import { X } from 'lucide-react';

interface PinEntryProps {
  student: Student;
  onSuccess: () => void;
  onCancel: () => void;
  isHighContrast: boolean;
}

export const PinEntry: React.FC<PinEntryProps> = ({
  student,
  onSuccess,
  onCancel,
  isHighContrast
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  
  const correctPin = '1234'; // Demo PIN
  
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const handleNumberClick = (number: string) => {
    if (pin.length < 4) {
      const newPin = pin + number;
      setPin(newPin);
      
      if (newPin.length === 4) {
        if (newPin === correctPin) {
          onSuccess();
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 1000);
        }
      }
    }
  };

  const handleClear = () => {
    setPin('');
    setError(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${cardColor} rounded-2xl p-4 sm:p-8 border-2 shadow-2xl max-w-md w-full`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="text-3xl sm:text-4xl">{student.avatar}</div>
            <div>
              <h2 className={`text-lg sm:text-xl font-bold ${textColor} font-abyssinica`}>
                {student.name}
              </h2>
              <p className={`text-xs sm:text-sm ${textColor} opacity-60`}>
                Enter your PIN
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
          </button>
        </div>

        {/* PIN Display */}
        <div className="flex justify-center space-x-2 sm:space-x-3 mb-6 sm:mb-8">
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 ${
                pin.length >= index 
                  ? error 
                    ? 'bg-red-500 border-red-500' 
                    : 'bg-green-500 border-green-500'
                  : 'border-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Number Pad */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <button
              key={number}
              onClick={() => handleNumberClick(number.toString())}
              className={`${cardColor} border-2 rounded-xl p-3 sm:p-4 text-xl sm:text-2xl font-bold hover:scale-105 transition-transform shadow-lg`}
            >
              {number}
            </button>
          ))}
          <button
            onClick={handleClear}
            className={`${cardColor} border-2 rounded-xl p-3 sm:p-4 text-base sm:text-lg font-bold hover:scale-105 transition-transform shadow-lg text-red-500`}
          >
            Clear
          </button>
          <button
            onClick={() => handleNumberClick('0')}
            className={`${cardColor} border-2 rounded-xl p-3 sm:p-4 text-xl sm:text-2xl font-bold hover:scale-105 transition-transform shadow-lg`}
          >
            0
          </button>
        </div>

        {error && (
          <div className="text-center text-red-500 font-bold text-sm sm:text-base">
            Incorrect PIN. Try again.
          </div>
        )}
        
        {!error && (
          <div className="text-center text-gray-500 text-xs sm:text-sm">
            Demo PIN: 1234
          </div>
        )}
      </div>
    </div>
  );
};