
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, searchQuery }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-2xl py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-pink-900/20 group-hover:rotate-12 transition-transform">K</div>
          <span className="text-2xl font-black text-white tracking-tighter">K-CENTRAL</span>
        </div>

        <div className="flex-1 max-w-lg mx-12 hidden md:block">
          <div className="relative group">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search by title, genre, or cast..."
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-full py-2.5 px-6 pl-12 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:bg-slate-800 text-slate-100 transition-all"
            />
            <svg className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-pink-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <a href="#" className="hidden lg:block text-slate-300 hover:text-white font-medium transition-colors">Catalog</a>
          <a href="#" className="hidden lg:block text-slate-300 hover:text-white font-medium transition-colors">Actors</a>
          <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg active:scale-95">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
