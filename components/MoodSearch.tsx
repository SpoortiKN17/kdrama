
import React, { useState } from 'react';
import { getGeminiRecommendation } from '../services/geminiService';
import { RecommendationResponse } from '../types';

const MoodSearch: React.FC = () => {
  const [mood, setMood] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<RecommendationResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;
    
    setIsLoading(true);
    try {
      const data = await getGeminiRecommendation(mood);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700">
      <h2 className="text-xl font-bold mb-4 flex items-center">
        <span className="bg-pink-500 p-2 rounded-lg mr-3">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </span>
        AI Mood Discovery
      </h2>
      
      <p className="text-sm text-slate-400 mb-6">
        Describe how you feel or what you're craving. Our AI will find the perfect K-Drama matches for you.
      </p>

      <form onSubmit={handleSubmit} className="relative mb-6">
        <input 
          type="text" 
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="e.g. I want a heart-wrenching romance set in the 1980s..."
          className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all text-slate-100"
        />
        <button 
          disabled={isLoading}
          className="absolute right-2 top-2 bottom-2 bg-pink-600 hover:bg-pink-700 disabled:bg-slate-700 text-white px-6 rounded-lg font-bold transition-all shadow-lg"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : 'Search'}
        </button>
      </form>

      {results && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Top AI Matches</h3>
          {results.recommendations.map((rec, idx) => (
            <div key={idx} className="bg-slate-900/80 p-4 rounded-xl border-l-4 border-pink-500 hover:bg-slate-900 transition-colors">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-100">{rec.title}</h4>
                <div className="flex gap-1">
                  {rec.matchingGenres.slice(0, 2).map(g => (
                    <span key={g} className="text-[10px] bg-slate-700 px-2 py-0.5 rounded">{g}</span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-400 italic">"{rec.reason}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MoodSearch;
