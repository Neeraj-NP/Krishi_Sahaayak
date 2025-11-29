import React from 'react';
import Hero from './Hero';
import { Camera, Upload, Search, ArrowRight } from 'lucide-react';
import { Language, View } from '../types';
import { getTranslation } from '../translations';

interface HomeProps {
  language: Language;
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ language, setView }) => {
  const t = getTranslation(language);

  return (
    <div>
      <Hero language={language} />
      
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">{t.howItWorksTitle}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10 transform scale-x-75"></div>

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-agri-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-agri-100">
                <Camera className="text-agri-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step1Title}</h3>
              <p className="text-gray-600 max-w-xs">{t.step1Desc}</p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-agri-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-agri-100">
                <Upload className="text-agri-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step2Title}</h3>
              <p className="text-gray-600 max-w-xs">{t.step2Desc}</p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-agri-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-agri-100">
                <Search className="text-agri-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t.step3Title}</h3>
              <p className="text-gray-600 max-w-xs">{t.step3Desc}</p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={() => setView('detector')}
              className="inline-flex items-center gap-2 bg-agri-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-agri-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {t.startDetection}
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;