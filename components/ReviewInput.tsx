
import React, { useState } from 'react';
import { Review } from '../types';

interface Props {
  onAnalyze: (reviews: Review[]) => void;
  isLoading: boolean;
}

const ReviewInput: React.FC<Props> = ({ onAnalyze, isLoading }) => {
  const [inputText, setInputText] = useState('');

  const handleManualSubmit = () => {
    if (!inputText.trim()) return;
    
    // Simple parser: Split by double newlines to treat as separate reviews
    const rawLines = inputText.split(/\n\n+/);
    const parsed: Review[] = rawLines.map((text, idx) => ({
      id: `rev-${idx}`,
      author: `User-${idx + 1}`,
      text: text.trim(),
      date: new Date(Date.now() - Math.random() * 1000000000).toISOString().split('T')[0],
      rating: 5
    })).filter(r => r.text.length > 5);

    onAnalyze(parsed);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const lines = content.split('\n');
      // Basic CSV heuristic: assume text is in one of the columns
      const parsed: Review[] = lines.slice(1).map((line, idx) => {
        const parts = line.split(',');
        return {
          id: `csv-${idx}`,
          author: parts[0] || 'Unknown',
          text: parts[1] || parts[0],
          date: parts[2] || new Date().toISOString().split('T')[0],
          rating: parseFloat(parts[3]) || 5
        };
      }).filter(r => r.text && r.text.length > 5);
      
      onAnalyze(parsed);
    };
    reader.readAsText(file);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Input Review Data
        </h2>
        
        <textarea
          className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none text-slate-700 placeholder:text-slate-400"
          placeholder="Paste reviews here... (Separate individual reviews with a blank line)"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <label className="cursor-pointer group">
              <span className="bg-slate-100 group-hover:bg-slate-200 px-4 py-2 rounded-lg text-sm font-medium text-slate-700 transition-colors inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Upload CSV
              </span>
              <input type="file" className="hidden" accept=".csv" onChange={handleFileUpload} />
            </label>
            <p className="text-xs text-slate-400">Supported formats: Plain Text, CSV</p>
          </div>

          <button
            onClick={handleManualSubmit}
            disabled={isLoading || !inputText.trim()}
            className={`px-8 py-3 rounded-xl font-semibold text-white transition-all shadow-lg shadow-indigo-200 flex items-center gap-2 ${
              isLoading || !inputText.trim() 
                ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Scanning Integrity...
              </>
            ) : (
              'Run Analysis'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewInput;
