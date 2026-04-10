'use client';

import { useLanguage } from '@/lib/language-context';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-background border border-border rounded-full px-3 py-1 text-sm font-medium">
      <Globe size={16} className="text-secondary" />
      <button 
        onClick={() => setLanguage('th')} 
        className={`${language === 'th' ? 'text-primary font-bold' : 'text-secondary hover:text-foreground'} transition-colors`}
      >
        TH
      </button>
      <span className="text-border">|</span>
      <button 
        onClick={() => setLanguage('en')} 
        className={`${language === 'en' ? 'text-primary font-bold' : 'text-secondary hover:text-foreground'} transition-colors`}
      >
        EN
      </button>
    </div>
  );
}
