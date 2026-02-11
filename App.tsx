
import React, { useState } from 'react';
import ReviewInput from './components/ReviewInput';
import Dashboard from './components/Dashboard';
import { analyzeReviews } from './services/geminiService';
import { Review, GlobalAnalysis } from './types';

const App: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [analysisResult, setAnalysisResult] = useState<GlobalAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = async (inputReviews: Review[]) => {
    setLoading(true);
    setError(null);
    setReviews(inputReviews);
    try {
      const result = await analyzeReviews(inputReviews);
      setAnalysisResult(result);
    } catch (err) {
      setError("Analysis failed. This might be due to a network error or API limit. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setAnalysisResult(null);
    setReviews([]);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass-card border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={reset}>
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">TrustLens</h1>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest leading-none">AI Integrity Suite</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
             <a href="#" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Documentation</a>
             <a href="#" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Methodology</a>
             <button className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-800 transition-all">
                API ACCESS
             </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-16 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Spot <span className="text-indigo-600">Deceptive</span> Reviews with AI Precision.
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Analyze datasets for astroturfing, bias, and manipulation patterns using TrustLens’ high-fidelity verification engine.
          </p>
        </div>
      </header>

      <main className="px-6">
        {!analysisResult ? (
          <div className="animate-in fade-in zoom-in duration-500">
            <ReviewInput onAnalyze={handleStartAnalysis} isLoading={loading} />
            {error && (
              <div className="max-w-4xl mx-auto mt-6 bg-rose-50 border border-rose-100 p-4 rounded-xl text-rose-600 text-sm font-medium flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}
            
            {/* Features Info */}
            <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.691.346a6 6 0 01-3.86.517l-2.388-.477a2 2 0 00-1.022.547l-1.16 1.16a2 2 0 002.828 2.828l1.16-1.16a2 2 0 00.547-1.022l.477-2.387a6 6 0 01.517-3.86l.346-.691a6 6 0 01.517-3.86l.477-2.387a2 2 0 00-.547-1.022l-1.16-1.16a2 2 0 00-2.828-2.828l1.16 1.16a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.691-.346a6 6 0 003.86-.517l2.388.477a2 2 0 001.022-.547l1.16-1.16a2 2 0 00-2.828-2.828l-1.16 1.16z"></path></svg>
                </div>
                <h4 className="font-bold text-slate-800">Pattern Recognition</h4>
                <p className="text-sm text-slate-500">Detects repetitive phrasing across multiple accounts indicating coordinated efforts.</p>
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h4 className="font-bold text-slate-800">Bias Scoring</h4>
                <p className="text-sm text-slate-500">Quantifies overly promotional or biased language that diverges from normal usage.</p>
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center text-rose-600">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h4 className="font-bold text-slate-800">Burst Analysis</h4>
                <p className="text-sm text-slate-500">Visualizes spikes in review frequency to flag inorganic inorganic volume surges.</p>
              </div>
            </div>
          </div>
        ) : (
          <Dashboard data={analysisResult} originalReviews={reviews} />
        )}
      </main>

      {/* Persistent CTA */}
      {analysisResult && (
        <div className="fixed bottom-8 right-8 z-40">
          <button 
            onClick={reset}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-bold shadow-2xl hover:bg-slate-800 transition-all active:scale-95 border border-white/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            New Analysis
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
