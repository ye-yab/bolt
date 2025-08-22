import React from 'react';

interface ProgressCoffeeProps {
  progress: number;
  isHighContrast: boolean;
}

export const ProgressCoffee: React.FC<ProgressCoffeeProps> = ({
  progress,
  isHighContrast
}) => {
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';
  
  return (
    <div className="text-center">
      <div className="relative mb-4">
        <svg width="60" height="75" viewBox="0 0 120 140" className="mx-auto sm:w-20 sm:h-25 lg:w-[120px] lg:h-[140px]">
          {/* Coffee cup */}
          <path
            d="M20 40 L20 110 Q20 120 30 120 L80 120 Q90 120 90 110 L90 40 Z"
            fill={isHighContrast ? '#666' : '#D4A574'}
            stroke={isHighContrast ? '#fff' : '#8B4513'}
            strokeWidth="2"
          />
          
          {/* Coffee cup handle */}
          <path
            d="M90 60 Q105 60 105 75 Q105 90 90 90"
            fill="none"
            stroke={isHighContrast ? '#fff' : '#8B4513'}
            strokeWidth="3"
          />
          
          {/* Coffee level */}
          <path
            d={`M22 ${110 - (progress * 0.7)} L22 108 Q22 118 32 118 L78 118 Q88 118 88 108 L88 ${110 - (progress * 0.7)} Z`}
            fill="#8B4513"
          />
          
          {/* Coffee cup rim */}
          <ellipse
            cx="55"
            cy="40"
            rx="35"
            ry="8"
            fill={isHighContrast ? '#666' : '#D4A574'}
            stroke={isHighContrast ? '#fff' : '#8B4513'}
            strokeWidth="2"
          />
          
          {/* Steam */}
          <path
            d="M45 35 Q50 25 45 15 Q40 5 45 -5"
            fill="none"
            stroke={isHighContrast ? '#fff' : '#AAA'}
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M55 35 Q60 25 55 15 Q50 5 55 -5"
            fill="none"
            stroke={isHighContrast ? '#fff' : '#AAA'}
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M65 35 Q70 25 65 15 Q60 5 65 -5"
            fill="none"
            stroke={isHighContrast ? '#fff' : '#AAA'}
            strokeWidth="2"
            opacity="0.7"
          />
        </svg>
      </div>
      
      <div className="space-y-2">
        <p className={`text-xs sm:text-sm lg:text-base ${textColor} opacity-80 font-abyssinica`}>
          የእድገት ቡና (Progress Coffee)
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 max-w-24 sm:max-w-32 mx-auto">
          <div 
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 sm:h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className={`text-xs sm:text-sm lg:text-lg font-bold ${textColor}`}>
          {progress}% Complete
        </p>
      </div>
    </div>
  );
};