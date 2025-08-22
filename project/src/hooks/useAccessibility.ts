import { useState, useEffect } from 'react';

export const useAccessibility = () => {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isDyslexicFont, setIsDyslexicFont] = useState(false);
  const [isTTSEnabled, setIsTTSEnabled] = useState(true);

  useEffect(() => {
    const savedSettings = localStorage.getItem('accessibility-settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setIsHighContrast(settings.isHighContrast || false);
      setIsDyslexicFont(settings.isDyslexicFont || false);
      setIsTTSEnabled(settings.isTTSEnabled !== undefined ? settings.isTTSEnabled : true);
    }
  }, []);

  const saveSettings = (settings: any) => {
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
  };

  const toggleHighContrast = () => {
    const newValue = !isHighContrast;
    setIsHighContrast(newValue);
    saveSettings({ isHighContrast: newValue, isDyslexicFont, isTTSEnabled });
  };

  const toggleDyslexicFont = () => {
    const newValue = !isDyslexicFont;
    setIsDyslexicFont(newValue);
    saveSettings({ isHighContrast, isDyslexicFont: newValue, isTTSEnabled });
  };

  const toggleTTS = () => {
    const newValue = !isTTSEnabled;
    setIsTTSEnabled(newValue);
    saveSettings({ isHighContrast, isDyslexicFont, isTTSEnabled: newValue });
  };

  return {
    isHighContrast,
    isDyslexicFont,
    isTTSEnabled,
    toggleHighContrast,
    toggleDyslexicFont,
    toggleTTS
  };
};