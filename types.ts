export enum AnalysisStatus {
  HEALTHY = 'HEALTHY',
  DISEASED = 'DISEASED',
  UNKNOWN = 'UNKNOWN'
}

export type Language = 'en' | 'hi';
export type View = 'home' | 'detector' | 'history';

export interface Solution {
  type: 'Organic' | 'Chemical' | 'Preventive';
  description: string;
}

export interface AnalysisResult {
  cropName: string;
  status: AnalysisStatus;
  diseaseName?: string;
  confidence: number;
  description: string;
  symptoms: string[];
  solutions: Solution[];
}

export interface HistoryItem extends AnalysisResult {
  id: string;
  timestamp: number;
  dateFormatted: string;
}

export interface ImageUploadState {
  file: File | null;
  previewUrl: string | null;
}