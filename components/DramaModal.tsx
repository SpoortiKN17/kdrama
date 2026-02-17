
import React from 'react';
import { Drama } from '../types';

interface DramaModalProps {
  drama: Drama;
  onClose: () => void;
}

const DramaModal: React.FC<DramaModalProps> = ({ drama, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative bg-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl overflow-hidden border border-slate-700 animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/60 rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative h-64 md:h-96">
          <img 
            src={drama.bannerUrl} 
            alt={drama.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          <div className="absolute bottom-6 left-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {drama.genres.map(genre => (
                <span key={genre} className="text-xs px-3 py-1 rounded-full bg-pink-600 text-white font-semibold">
                  {genre}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-2">{drama.title}</h1>
            <p className="text-pink-400 font-medium text-lg mb-2">{drama.originalTitle}</p>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-xl font-bold mb-4 text-slate-100 border-b border-slate-800 pb-2">Synopsis</h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              {drama.description}
            </p>

            <h2 className="text-xl font-bold mb-4 text-slate-100 border-b border-slate-800 pb-2">Main Cast</h2>
            <div className="flex flex-wrap gap-3">
              {drama.cast.map((actor, idx) => (
                <div key={idx} className="flex items-center bg-slate-800 p-2 rounded-xl pr-4 border border-slate-700">
                  <div className="w-10 h-10 rounded-full bg-slate-700 mr-3 flex items-center justify-center text-slate-400 font-bold">
                    {actor[0]}
                  </div>
                  <span className="text-slate-200 font-medium">{actor}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-4 text-slate-100">Quick Facts</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Rating</span>
                <span className="text-yellow-400 font-bold flex items-center">
                  <svg className="w-4 h-4 mr-1 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {drama.rating}/10
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Episodes</span>
                <span className="text-slate-200">{drama.episodes} eps</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Year</span>
                <span className="text-slate-200">{drama.year}</span>
              </div>
              <button className="w-full mt-6 bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-xl transition-all shadow-xl shadow-pink-900/20 active:scale-95">
                Add to Watchlist
              </button>
              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition-all active:scale-95">
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DramaModal;
