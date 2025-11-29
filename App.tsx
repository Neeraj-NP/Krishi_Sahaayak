import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import ImageUpload from './components/ImageUpload';
import ResultCard from './components/ResultCard';
import History from './components/History';
import { analyzeCropImage } from './services/geminiService';
import { AnalysisResult, Language, View } from './types';
import { saveResult } from './services/storage';
import { AlertCircle } from 'lucide-react';
import { getTranslation } from './translations';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [currentView, setCurrentView] = useState<View>('home');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const t = getTranslation(language);

  const handleImageSelected = async (file: File) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Pass the selected language to the service
      const data = await analyzeCropImage(file, language);
      setResult(data);
      // Save successful analysis to history
      saveResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home language={language} setView={setCurrentView} />;
      
      case 'history':
        return <History language={language} />;
        
      case 'detector':
      default:
        return (
          <>
             <div className="mt-8 relative z-10 mb-12">
              <ImageUpload 
                onImageSelected={handleImageSelected} 
                isLoading={loading}
                language={language}
              />
            </div>

            {error && (
              <div className="max-w-2xl mx-auto px-4 mb-8">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md flex items-start gap-3">
                  <AlertCircle className="text-red-500 mt-0.5" size={20} />
                  <div>
                    <h3 className="text-red-800 font-medium text-sm">{t.errorTitle}</h3>
                    <p className="text-red-700 text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {result && (
              <div className="px-4 pb-12">
                 <ResultCard result={result} language={language} />
              </div>
            )}
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 pb-20">
      <Header 
        language={language} 
        setLanguage={handleLanguageChange}
        currentView={currentView}
        setView={setCurrentView}
      />
      
      <main>
        {renderContent()}
      </main>

      <footer className="mt-auto border-t border-gray-200 py-8 text-center text-gray-500 text-sm bg-white">
        <p>{t.footerCopyright}</p>
        <p className="mt-2 text-xs">{t.footerDisclaimer}</p>
      </footer>
    </div>
  );
};

export default App;