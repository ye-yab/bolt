import { useState, useEffect } from 'react';

export type Language = 'en' | 'am';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('am');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('app-language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'am')) {
      setCurrentLanguage(savedLanguage as Language);
    }
  }, []);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('app-language', language);
  };

  return {
    currentLanguage,
    setLanguage
  };
};