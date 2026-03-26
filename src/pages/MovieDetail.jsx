import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { dummyShowsData } from "../assets/assets";
import { Heart, ChevronLeft, Play, Ticket } from 'lucide-react';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  // Find movie by ID (handling both string _id and number id)
  const movie = dummyShowsData.find(m => m.id.toString() === id || m._id === id);

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] text-white flex flex-col items-center justify-center gap-4">
        <p className="text-xl opacity-50">Movie not found</p>
        <button 
          onClick={() => navigate('/movie')}
          className="text-[#e8375a] hover:underline"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  // Data Formatting
  const language = movie.original_language?.toUpperCase() || "ENGLISH";
  const rating = movie.vote_average ? (movie.vote_average / 2).toFixed(1) : "4.5";
  const duration = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "2h 19m";
  const genres = movie.genres?.map(g => g.name).join(" | ") || "Action | Adventure";

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans pt-24 pb-12">
      
      {/* Back Button */}
      <div className="max-w-5xl mx-auto px-10 mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-sm opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft size={18} />
          Back
        </button>
      </div>

      {/* Main Content Card */}
      <div className="max-w-5xl mx-auto px-10 flex flex-col md:flex-row items-center md:items-start gap-14">

        {/* Poster with Glow Effect */}
        <div className="flex-shrink-0 w-64 group relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#e8375a] to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src={movie.poster_path}
              alt={movie.title}
              className="w-full aspect-[2/3] object-cover block group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="flex-1 text-center md:text-left">
          
          <p className="text-[#e8375a] text-xs font-bold tracking-[3px] uppercase mb-3">
            {language}
          </p>

          <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {movie.title}
          </h1>

          <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
            <div className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <svg className="w-4 h-4 fill-[#e8375a]" viewBox="0 0 20 20">
                <path d="M10 1l2.39 4.84L18 6.74l-4 3.9.94 5.5L10 13.5l-4.94 2.64.94-5.5-4-3.9 5.61-.9z" />
              </svg>
              <span className="text-sm font-semibold text-gray-200">
                {rating} <span className="text-gray-500 font-normal">/ 5</span>
              </span>
            </div>
            <span className="text-xs text-gray-500 font-medium px-2 py-1 border border-white/10 rounded uppercase tracking-tighter">
                {movie.vote_count.toLocaleString()} votes
            </span>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed max-w-xl mb-6 italic">
            {movie.tagline || "An epic cinematic journey awaits."}
          </p>

          <p className="text-base text-gray-300 leading-relaxed max-w-2xl mb-8">
            {movie.overview}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-gray-500 mb-10 font-medium uppercase tracking-widest">
            <span>{duration}</span>
            <span className="opacity-20">|</span>
            <span>{genres}</span>
            <span className="opacity-20">|</span>
            <span>{movie.release_date}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            
            <button className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#1e1e1e] border border-white/5 text-sm font-bold hover:bg-[#2a2a2a] hover:border-white/20 transition-all cursor-pointer">
              <Play size={18} fill="currentColor" />
              Watch Trailer
            </button>

            <Link to={`/movie/${movie.id}/date`} className="flex-1 max-w-[200px]">
              <button className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#e8375a] text-sm font-black hover:bg-[#cf2e4e] hover:shadow-[0_0_20px_rgba(232,55,90,0.4)] transition-all cursor-pointer">
                <Ticket size={18} />
                BUY TICKETS
              </button>
            </Link>

            <button 
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isFavorite 
                ? "bg-[#e8375a]/10 border-[#e8375a]" 
                : "bg-white/5 border-white/5 hover:border-white/20"
              }`}
            >
              <Heart 
                size={22} 
                fill={isFavorite ? "#e8375a" : "none"} 
                color={isFavorite ? "#e8375a" : "white"} 
              />
            </button>

          </div>
        </div>
      </div>

      {/* Technical Divider */}
      <div className="max-w-5xl mx-auto px-10 mt-20">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </div>
  );
};

export default MovieDetail;
