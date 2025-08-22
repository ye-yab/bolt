import React from 'react';
import { ArrowLeft, Moon, Sun, Volume2, VolumeX, Eye, EyeOff } from 'lucide-react';
import { Language } from '../hooks/useLanguage';

interface SettingsPanelProps {
  isHighContrast: boolean;
  isDyslexicFont: boolean;
  isTTSEnabled: boolean;
  currentLanguage: Language;
  onToggleHighContrast: () => void;
  onToggleDyslexicFont: () => void;
  onToggleTTS: () => void;
  onSetLanguage: (language: Language) => void;
  onBackClick: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isHighContrast,
  isDyslexicFont,
  isTTSEnabled,
  currentLanguage,
  onToggleHighContrast,
  onToggleDyslexicFont,
  onToggleTTS,
  onSetLanguage,
  onBackClick
}) => {
  const bgColor = isHighContrast ? 'bg-black' : 'bg-gradient-to-br from-green-50 to-yellow-50';
  const cardColor = isHighContrast ? 'bg-gray-800 border-white' : 'bg-white border-green-200';
  const textColor = isHighContrast ? 'text-white' : 'text-gray-800';

  const SettingToggle = ({ 
    label, 
    description, 
    enabled, 
    onToggle, 
    icon: Icon 
  }: { 
    label: string; 
    description: string; 
    enabled: boolean; 
    onToggle: () => void; 
    icon: React.ElementType;
  }) => (
    <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Icon className="w-8 h-8 text-gray-600" />
          <div>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica`}>
              {label}
            </h3>
            <p className={`text-sm ${textColor} opacity-60`}>
              {description}
            </p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className={`relative w-16 h-8 rounded-full transition-colors ${
            enabled ? 'bg-green-500' : 'bg-gray-300'
          }`}
        >
          <div
            className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform ${
              enabled ? 'translate-x-8' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${bgColor} p-6`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={onBackClick}
            className={`p-2 rounded-full ${cardColor} border-2 hover:scale-105 transition-transform`}
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className={`text-3xl font-bold ${textColor} font-abyssinica`}>
              ማሰማሪያ (Settings)
            </h1>
            <p className={`text-lg ${textColor} opacity-60`}>
              Customize your learning experience
            </p>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-6">
          <SettingToggle
            label="High Contrast Mode"
            description="Improves readability for visually impaired users"
            enabled={isHighContrast}
            onToggle={onToggleHighContrast}
            icon={isHighContrast ? Moon : Sun}
          />

          <SettingToggle
            label="Dyslexic Font"
            description="Uses OpenDyslexic font for better readability"
            enabled={isDyslexicFont}
            onToggle={onToggleDyslexicFont}
            icon={isDyslexicFont ? Eye : EyeOff}
          />

          <SettingToggle
            label="Text-to-Speech"
            description="Enables Amharic voice narration"
            enabled={isTTSEnabled}
            onToggle={onToggleTTS}
            icon={isTTSEnabled ? Volume2 : VolumeX}
          />

          {/* Language Settings */}
          <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica mb-4`}>
              የቋንቋ ምረጣ (Language Settings)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => onSetLanguage('am')}
                className={`p-4 border-2 rounded-xl font-bold transition-colors ${
                  currentLanguage === 'am'
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                አማርኛ (Amharic)
              </button>
              <button 
                onClick={() => onSetLanguage('en')}
                className={`p-4 border-2 rounded-xl font-bold transition-colors ${
                  currentLanguage === 'en'
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Data & Privacy */}
          <div className={`${cardColor} rounded-2xl p-6 border-2 shadow-lg`}>
            <h3 className={`text-xl font-bold ${textColor} font-abyssinica mb-4`}>
              መረጃ እና ግላዊነት (Data & Privacy)
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-bold ${textColor}`}>Offline Mode</p>
                  <p className={`text-sm ${textColor} opacity-60`}>
                    Download lessons for offline learning
                  </p>
                </div>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  Download
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-bold ${textColor}`}>Data Usage</p>
                  <p className={`text-sm ${textColor} opacity-60`}>
                    Low bandwidth mode for slow connections
                  </p>
                </div>
                <div className="text-green-500 font-bold">
                  Active
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};