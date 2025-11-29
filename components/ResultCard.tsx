import React from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle, Thermometer, Droplets, Shield, Sprout, Leaf } from 'lucide-react';
import { AnalysisResult, AnalysisStatus, Language } from '../types';
import { getTranslation } from '../translations';

interface ResultCardProps {
  result: AnalysisResult;
  language: Language;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, language }) => {
  const t = getTranslation(language);
  const isHealthy = result.status === AnalysisStatus.HEALTHY;
  const isDiseased = result.status === AnalysisStatus.DISEASED;
  const isUnknown = result.status === AnalysisStatus.UNKNOWN;

  const statusColor = isHealthy 
    ? "bg-green-100 text-green-800 border-green-200" 
    : isDiseased 
      ? "bg-red-100 text-red-800 border-red-200"
      : "bg-gray-100 text-gray-800 border-gray-200";

  const StatusIcon = isHealthy ? CheckCircle2 : isDiseased ? AlertTriangle : HelpCircle;

  if (isUnknown) {
    return (
      <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-2xl shadow-sm border border-gray-200 text-center">
        <div className="inline-flex p-3 bg-gray-100 rounded-full mb-4">
          <HelpCircle size={32} className="text-gray-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{t.resultUnknownTitle}</h3>
        <p className="text-gray-600 max-w-md mx-auto">{result.description}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 animate-fade-in-up">
      {/* Main Status Header */}
      <div className={`p-6 rounded-t-2xl border-x border-t ${statusColor} border-b-0`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <StatusIcon size={32} className="mt-1" />
            <div>
              <h2 className="text-2xl font-bold">
                {isHealthy ? t.resultHealthy : result.diseaseName}
              </h2>
              <p className="font-medium opacity-90">
                {result.cropName} • {result.confidence}% {t.resultConfidence}
              </p>
            </div>
          </div>
          <div className="px-3 py-1 bg-white/50 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wider">
            {result.status}
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="bg-white border-x border-b border-gray-200 rounded-b-2xl shadow-sm overflow-hidden">
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Description & Symptoms */}
          <div>
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">{t.resultOverview}</h3>
              <p className="text-gray-700 leading-relaxed">
                {result.description}
              </p>
            </div>

            {result.symptoms && result.symptoms.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{t.resultSymptoms}</h3>
                <ul className="space-y-2">
                  {result.symptoms.map((symptom, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 shrink-0" />
                      {symptom}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Solutions */}
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
             <h3 className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-4 border-b border-gray-200 pb-2">
               <Sprout className="text-agri-600" size={20} /> 
               {t.resultTreatments}
             </h3>
             
             <div className="space-y-4">
               {result.solutions.map((sol, idx) => (
                 <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-2">
                      {sol.type === 'Organic' && <Leaf size={16} className="text-green-500" />}
                      {sol.type === 'Chemical' && <Droplets size={16} className="text-blue-500" />}
                      {sol.type === 'Preventive' && <Shield size={16} className="text-purple-500" />}
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        sol.type === 'Organic' ? 'bg-green-100 text-green-700' : 
                        sol.type === 'Chemical' ? 'bg-blue-100 text-blue-700' : 
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {sol.type.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{sol.description}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;