import { AnalysisResult, HistoryItem } from '../types';

const STORAGE_KEY = 'krishibuddy_history';

export const saveResult = (result: AnalysisResult): void => {
  try {
    const history = getHistory();
    const newItem: HistoryItem = {
      ...result,
      id: Date.now().toString(),
      timestamp: Date.now(),
      dateFormatted: new Date().toLocaleDateString()
    };
    
    // Add to beginning of array
    const updatedHistory = [newItem, ...history];
    
    // Limit to 50 items to prevent storage issues
    if (updatedHistory.length > 50) {
      updatedHistory.length = 50;
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save history:', error);
  }
};

export const getHistory = (): HistoryItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to read history:', error);
    return [];
  }
};

export const clearHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const deleteHistoryItem = (id: string): HistoryItem[] => {
  const history = getHistory();
  const updated = history.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};