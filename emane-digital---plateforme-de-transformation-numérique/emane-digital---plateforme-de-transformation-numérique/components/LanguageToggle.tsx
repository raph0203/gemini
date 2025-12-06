import React from 'react';
import type { Language } from '../translations';
import { useLanguage } from '../LanguageProvider';

const languages: { value: Language; label: string }[] = [
  { value: 'fr', label: 'FR' },
  { value: 'en', label: 'EN' },
];

const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 text-gray-300">
      {languages.map(({ value, label }) => {
        const isActive = language === value;
        return (
          <button
            key={value}
            onClick={() => setLanguage(value)}
            className={`text-sm font-semibold px-3 py-1 rounded-full border transition-colors duration-300 ${
              isActive
                ? 'bg-cyan-500 border-cyan-500 text-white'
                : 'border-gray-600 hover:border-cyan-400 hover:text-cyan-400'
            }`}
            aria-pressed={isActive}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;

