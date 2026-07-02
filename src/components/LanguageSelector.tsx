import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../utils/translations';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  return (
    <div className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 transition">
      <Globe className="w-4 h-4 text-slate-500" />
      <select
        value={language}
        onChange={handleLangChange}
        className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
        aria-label="Select Language"
      >
        <option value="en">English (EN)</option>
        <option value="hi">हिन्दी (HI)</option>
        <option value="mr">मराठी (MR)</option>
      </select>
    </div>
  );
};
