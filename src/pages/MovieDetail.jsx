import React, { useState  } from 'react'
import { useParams ,Link } from 'react-router-dom'
import { dummyShowsData } from "../assets/assets";
import { Heart } from 'lucide-react';


const MovieDetail = ({handldeFavorite, fav}) => {
  
  const [ isFavorite , SetIsFavorite] = useState(false);
  const { id } = useParams();
  const movie = dummyShowsData.find(m => m.id == id);
  
  if (!movie) return <p className="text-white p-8">Movie not found</p>;

  const language = movie.original_language || "ENGLISH";
  const rating = movie.vote_average ? (movie.vote_average / 2).toFixed(1) : "4.5";
  const duration = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "2h 19m";
  const genres = movie.genres?.map(g => g.name).join(" | ") || "Action | Adventure";
  const releaseDate = movie.release_date
  

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans mt-7">

      {/* Hero */}
      <div className="max-w-5xl mx-auto px-10 py-16 flex items-center gap-14">

        {/* Poster */}
        <div className="flex-shrink-0 w-56 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <img
            src={movie.poster_path}
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover block"
          />
        </div>

        {/* Info */}
        <div className="flex-1">

          {/* Language */}
          <p className="text-[#e8375a] text-xs font-bold tracking-[3px] uppercase mb-3">
            {language}
          </p>

          {/* Title */}
          <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-4">
            {movie.title}
          </h1>

          {/* IMDb Rating */}
          <div className="flex items-center gap-2 mb-5">
            <svg className="w-4 h-4 fill-[#e8375a]" viewBox="0 0 20 20">
              <path d="M10 1l2.39 4.84L18 6.74l-4 3.9.94 5.5L10 13.5l-4.94 2.64.94-5.5-4-3.9 5.61-.9z" />
            </svg>
            <span className="text-sm font-semibold text-gray-300">
              {rating} Rating
            </span>
          </div>

          {/* Overview */}
          <p className="text-sm text-gray-400 leading-relaxed max-w-xl mb-5">
            {movie.overview}
          </p>

          {/* Meta */}
          <p className="text-xs text-gray-500 mb-8">
            {duration} &bull; {genres} &bull; {releaseDate}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3">

            {/* Watch Trailer */}
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1e1e1e] border border-[#333] text-sm font-semibold hover:bg-[#2a2a2a] transition-colors cursor-pointer">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
              </svg>
              Watch Trailer
            </button>

            {/* Buy Tickets */}
            <button className="px-7 py-3 rounded-xl bg-[#e8375a] text-sm font-bold hover:bg-[#cf2e4e] transition-colors cursor-pointer">
              Buy Tickets
            </button>
          
            <button onClick={()=>{SetIsFavorite(!isFavorite) , handldeFavorite(movie)} }>
                {isFavorite  ? < Heart color="#f00000"/> : <Heart/>} 
            </button>
          

          

          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-10">
        <div className="h-px bg-[#222]" />
      </div>

   

    </div>
  );
};

export default MovieDetail;
