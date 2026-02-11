
import React from 'react';
import { GlobalAnalysis, Review } from '../types';
import Visuals from './Visuals';

interface Props {
  data: GlobalAnalysis;
  originalReviews: Review[];
}

const Dashboard: React.FC<Props> = ({ data, originalReviews }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-emerald-50 border-emerald-100';
    if (score >= 50) return 'bg-amber-50 border-amber-100';
    return 'bg-rose-50 border-rose-100';
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-10 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Summary Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">Overall Trust Score</p>
          <div className="flex items-end gap-2">
            <span className={`text-4xl font-black ${getScoreColor(data.overallTrustScore)}`}>
              {data.overallTrustScore}%
            </span>
            <span className="text-slate-400 pb-1 font-medium">Authentic</span>
          </div>
          <div className="w-full bg-slate-100 h-2 mt-4 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${data.overallTrustScore >= 70 ? 'bg-emerald-500' : data.overallTrustScore >= 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
              style={{ width: `${data.overallTrustScore}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 col-span-1 md:col-span-2">
          <h3 className="text-sm font-medium text-slate-500 mb-2 uppercase tracking-wider">Executive Summary</h3>
          <p className="text-slate-700 leading-relaxed italic">"{data.summary}"</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {data.anomalies.map((anomaly, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
                {anomaly}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Analytics */}
      <Visuals burstTimeline={data.burstTimeline} reviews={data.reviews} />

      {/* Detailed Analysis Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 px-2 flex items-center gap-2">
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 012 2v1m-6-6a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          Per-Review Fingerprint
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.reviews.map((result) => {
            const original = originalReviews.find(r => r.id === result.id);
            return (
              <div key={result.id} className={`p-6 rounded-2xl border ${getScoreBg(result.authenticityScore)} transition-all hover:shadow-md`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-slate-800">{original?.author || 'Anonymous'}</h4>
                    <p className="text-xs text-slate-500">{original?.date}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-black ${getScoreColor(result.authenticityScore)}`}>
                      {result.authenticityScore}%
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Trust Index</div>
                  </div>
                </div>

                <div className="bg-white/50 p-4 rounded-xl mb-4 border border-white/40">
                  <p className="text-sm text-slate-700 line-clamp-3 italic">"{original?.text}"</p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {result.patterns.map((tag, idx) => (
                      <span key={idx} className="bg-white text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-slate-100 text-slate-500 shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">AI Explanation</h5>
                    <p className="text-sm text-slate-600 leading-relaxed">{result.explanation}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                       <span className="text-[10px] font-bold text-slate-400 uppercase">Bias Detection</span>
                       <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden ml-2">
                         <div 
                          className="h-full bg-amber-400" 
                          style={{ width: `${result.biasScore}%` }}
                         />
                       </div>
                    </div>
                    <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      result.sentiment === 'positive' ? 'bg-emerald-100 text-emerald-700' : 
                      result.sentiment === 'negative' ? 'bg-rose-100 text-rose-700' : 
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {result.sentiment}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
