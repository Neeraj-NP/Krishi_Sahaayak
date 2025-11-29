import React from 'react';
import { Sprout, Languages } from 'lucide-react';
import { Language, View } from '../types';
import { getTranslation } from '../translations';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, currentView, setView }) => {
  const t = getTranslation(language);

  const getLinkClass = (view: View) => {
    const baseClass = "px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer";
    if (currentView === view) {
      return `${baseClass} text-gray-900 border-b-2 border-agri-500`;
    }
    return `${baseClass} text-gray-500 hover:text-agri-600`;
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setView('home')}
          >
            <div className="bg-agri-500 p-2 rounded-lg text-white">
              <Sprout size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">{t.appTitle}</h1>
              <p className="text-xs text-agri-600 font-medium">{t.appSubtitle}</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setView('home')} 
              className={getLinkClass('home')}
            >
              {t.navHome}
            </button>
            <button 
              onClick={() => setView('detector')} 
              className={getLinkClass('detector')}
            >
              {t.navDetector}
            </button>
            <button 
              onClick={() => setView('history')} 
              className={getLinkClass('history')}
            >
              {t.navHistory}
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 text-sm font-medium transition-colors"
            >
              <Languages size={16} className="text-gray-500" />
              <span>{language === 'en' ? 'English' : 'हिंदी'}</span>
            </button>
            <button className="hidden sm:block bg-agri-50 text-agri-700 hover:bg-agri-100 px-4 py-2 rounded-full text-sm font-semibold transition-colors">
              {t.navSupport}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;