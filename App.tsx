
import React, { useState, useMemo } from 'react';
import { DRAMAS, GENRES } from './constants';
import { Drama } from './types';
import Navbar from './components/Navbar';
import DramaCard from './components/DramaCard';
import MoodSearch from './components/MoodSearch';
import DramaModal from './components/DramaModal';

const App: React.FC = () => {
  const [selectedDrama, setSelectedDrama] = useState<Drama | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const filteredDramas = useMemo(() => {
    return DRAMAS.filter(drama => {
      const matchesSearch = drama.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            drama.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = !selectedGenre || drama.genres.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
  }, [searchQuery, selectedGenre]);

  const trendingDramas = useMemo(() => DRAMAS.filter(d => d.trending), []);

  return (
    <div className="min-h-screen pb-20 selection:bg-pink-500/30">
      <Navbar 
        onSearch={setSearchQuery} 
        searchQuery={searchQuery}
      />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/1015/1920/1080" 
            className="w-full h-full object-cover blur-sm brightness-50"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-400 text-sm font-bold tracking-widest uppercase mb-4 border border-pink-500/30">
            Hallyu Wave is Calling
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl">
            Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">K-Drama</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            From heartwarming romances to gripping thrillers, explore the best of Korean storytelling with our AI-powered curation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-all shadow-xl active:scale-95"
            >
              Start Exploring
            </button>
            <button 
              onClick={() => document.getElementById('ai-discover')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-pink-600 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition-all shadow-xl active:scale-95 flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16 12.728l-1.414-1.414a1 1 0 10-1.414 1.414L14.586 14.14a1 1 0 001.414-1.414z" />
              </svg>
              AI Mood Finder
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 mt-12 space-y-24">
        
        {/* Trending Section */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Currently Hot</h2>
              <p className="text-slate-400">The most discussed dramas this week</p>
            </div>
            <div className="hidden md:flex gap-2">
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {trendingDramas.map(drama => (
              <DramaCard 
                key={drama.id} 
                drama={drama} 
                onClick={setSelectedDrama} 
              />
            ))}
          </div>
        </section>

        {/* AI Discovery Section */}
        <section id="ai-discover" className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-bold text-white mb-4">Can't decide?</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Our advanced recommendation engine uses Gemini 3 Flash to understand exactly what you're in the mood for. Describe a plot point, a vibe, or a specific emotion.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-pink-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Genre-bending suggestions
              </li>
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-pink-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Mood-based matching
              </li>
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-pink-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Deep catalog understanding
              </li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <MoodSearch />
          </div>
        </section>

        {/* Main Catalog Section */}
        <section id="catalog" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <h2 className="text-3xl font-bold text-white">Full Library</h2>
            
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedGenre(null)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${!selectedGenre ? 'bg-pink-600 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
              >
                All
              </button>
              {GENRES.map(genre => (
                <button 
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedGenre === genre ? 'bg-pink-600 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {filteredDramas.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredDramas.map(drama => (
                <DramaCard 
                  key={drama.id} 
                  drama={drama} 
                  onClick={setSelectedDrama} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-slate-800/30 rounded-3xl border border-dashed border-slate-700">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-xl font-bold text-slate-400 mb-2">No dramas found</h3>
              <p className="text-slate-500">Try adjusting your search or genre filter.</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedGenre(null);}}
                className="mt-6 text-pink-500 hover:text-pink-400 font-bold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center font-bold text-white">K</div>
            <span className="text-xl font-bold text-white tracking-tight">K-Drama Central</span>
          </div>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-8">
            Your ultimate destination for discovering, tracking, and analyzing Korean entertainment. Powered by Gemini AI.
          </p>
          <div className="flex justify-center space-x-6 text-slate-400 mb-8">
            <a href="#" className="hover:text-pink-500 transition-colors">About</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Contact</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Twitter</a>
          </div>
          <p className="text-slate-600 text-xs">
            © 2024 K-Drama Central. All images are for demonstration purposes.
          </p>
        </div>
      </footer>

      {/* Detail Modal */}
      {selectedDrama && (
        <DramaModal 
          drama={selectedDrama} 
          onClose={() => setSelectedDrama(null)} 
        />
      )}
    </div>
  );
};

export default App;
