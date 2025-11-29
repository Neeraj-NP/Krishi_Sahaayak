import React, { useEffect, useState } from 'react';
import { HistoryItem, Language, AnalysisStatus } from '../types';
import { getHistory, deleteHistoryItem } from '../services/storage';
import { getTranslation } from '../translations';
import { Trash2, Calendar, Sprout, AlertTriangle, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import ResultCard from './ResultCard';

interface HistoryProps {
  language: Language;
}

const History: React.FC<HistoryProps> = ({ language }) => {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const t = getTranslation(language);

  useEffect(() => {
    setItems(getHistory());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteHistoryItem(id);
    setItems(updated);
    if (selectedItem?.id === id) {
      setSelectedItem(null);
    }
  };

  const StatusIcon = ({ status }: { status: AnalysisStatus }) => {
    switch (status) {
      case AnalysisStatus.HEALTHY: return <CheckCircle2 className="text-green-500" size={20} />;
      case AnalysisStatus.DISEASED: return <AlertTriangle className="text-red-500" size={20} />;
      default: return <HelpCircle className="text-gray-400" size={20} />;
    }
  };

  if (selectedItem) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button 
          onClick={() => setSelectedItem(null)}
          className="mb-4 text-gray-500 hover:text-agri-600 flex items-center gap-1 text-sm font-medium"
        >
          ← {t.navHistory}
        </button>
        <ResultCard result={selectedItem} language={language} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Calendar className="text-agri-600" />
        {t.historyTitle}
      </h2>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sprout className="text-gray-400" size={32} />
          </div>
          <p className="text-gray-500 font-medium">{t.historyEmpty}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${
                    item.status === AnalysisStatus.HEALTHY ? 'bg-green-50' :
                    item.status === AnalysisStatus.DISEASED ? 'bg-red-50' : 'bg-gray-50'
                  }`}>
                    <StatusIcon status={item.status} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {item.status === AnalysisStatus.HEALTHY ? t.resultHealthy : item.diseaseName}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="font-medium text-agri-600">{item.cropName}</span>
                      <span>•</span>
                      <span>{item.dateFormatted}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button 
                    onClick={(e) => handleDelete(item.id, e)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title={t.delete}
                  >
                    <Trash2 size={18} />
                  </button>
                  <ChevronRight className="text-gray-300 group-hover:text-agri-600 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;