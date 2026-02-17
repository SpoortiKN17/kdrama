
import React from 'react';
import { Drama } from '../types';

interface DramaCardProps {
  drama: Drama;
  onClick: (drama: Drama) => void;
}

const DramaCard: React.FC<DramaCardProps> = ({ drama, onClick }) => {
  return (
    <div 
      className="group relative cursor-pointer overflow-hidden rounded-xl bg-slate-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20"
      onClick={() => onClick(drama)}
    >
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img 
          src={drama.imageUrl} 
          alt={drama.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
      </div>
      
      <div className="absolute bottom-0 p-4 w-full">
        <div className="flex flex-wrap gap-1 mb-2">
          {drama.genres.slice(0, 2).map(genre => (
            <span key={genre} className="text-[10px] px-2 py-0.5 rounded-full bg-pink-600/80 text-white font-medium">
              {genre}
            </span>
          ))}
        </div>
        <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-pink-400 transition-colors">
          {drama.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="flex items-center">
            <svg className="w-3 h-3 text-yellow-400 mr-1 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {drama.rating}
          </span>
          <span>{drama.year}</span>
        </div>
      </div>
      
      {drama.trending && (
        <div className="absolute top-2 right-2 bg-pink-600 text-[10px] font-bold px-2 py-1 rounded shadow-lg animate-pulse">
          HOT
        </div>
      )}
    </div>
  );
};

export default DramaCard;
