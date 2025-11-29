import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../translations';

interface ImageUploadProps {
  onImageSelected: (file: File) => void;
  isLoading: boolean;
  language: Language;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, isLoading, language }) => {
  const t = getTranslation(language);
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onImageSelected(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const clearImage = () => {
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4">
      <div 
        className={`relative group border-2 border-dashed rounded-2xl transition-all duration-300 ease-in-out ${
          dragActive ? 'border-agri-500 bg-agri-50' : 'border-gray-300 bg-white hover:border-agri-400'
        } ${preview ? 'h-auto p-4' : 'h-64 flex items-center justify-center'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
          disabled={isLoading}
        />

        {preview ? (
          <div className="relative w-full">
            <img 
              src={preview} 
              alt="Uploaded crop" 
              className="w-full h-64 sm:h-80 object-cover rounded-xl shadow-md"
            />
            {!isLoading && (
              <button 
                onClick={(e) => {
                    e.stopPropagation(); 
                    clearImage();
                }}
                className="absolute top-2 right-2 bg-white/90 p-2 rounded-full text-gray-700 hover:text-red-500 shadow-sm transition-colors"
              >
                <X size={20} />
              </button>
            )}
            {isLoading && (
               <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <div className="flex flex-col items-center text-white">
                    <svg className="animate-spin h-10 w-10 text-agri-400 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="font-medium animate-pulse">{t.analyzing}</p>
                  </div>
               </div>
            )}
          </div>
        ) : (
          <div 
            className="text-center p-6 cursor-pointer w-full h-full flex flex-col items-center justify-center"
            onClick={() => inputRef.current?.click()}
          >
            <div className="bg-agri-50 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
              <Upload className="text-agri-600" size={32} />
            </div>
            <p className="text-lg font-medium text-gray-700 mb-1">
              {t.uploadClick}
            </p>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">
              {t.uploadSupport}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;