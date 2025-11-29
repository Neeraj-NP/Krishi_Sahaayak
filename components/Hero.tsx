import React from 'react';
import { Camera, ShieldCheck, Zap } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../translations';

interface HeroProps {
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <div className="bg-gradient-to-b from-agri-50 to-white pt-10 pb-12 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight mb-4">
          {t.heroTitle} <span className="text-agri-600">{t.heroTitleHighlight}</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          {t.heroDescription}
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <Camera className="text-agri-500" size={18} />
            <span>{t.featureCapture}</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <Zap className="text-yellow-500" size={18} />
            <span>{t.featureInstant}</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <ShieldCheck className="text-blue-500" size={18} />
            <span>{t.featureExpert}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;