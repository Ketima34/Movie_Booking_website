import React, { useState } from 'react'
import { useParams, useNavigate,Link } from 'react-router-dom'
import { dummyShowsData, dummyDateTimeData ,dummyTrailers} from "../assets/assets";
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import ReactPlayer from 'react-player';
const MovieDetail = ({ handldeFavorite }) => {

  const [isFavorite, SetIsFavorite] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = dummyShowsData.find(m => m.id == id);
  const trailers = dummyTrailers.filter(t => t.movieId == id);
  // --- Date & Time State ---
  
  const [selectedTrailer, setSelectedTrailer] = useState(trailers[0]);
  const availableDates = Object.keys(dummyDateTimeData); // e.g. ["2025-07-24", ...]
  const [selectedDateKey, setSelectedDateKey] = useState(availableDates[0] || null);
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedShowId, setSelectedShowId] = useState(
    dummyDateTimeData[availableDates[0]]?.[0]?.showId || null
  );

  function handleTrailerClick(trailer) {
    // For simplicity, we'll just alert the trailer URL.
    // In a real app, you'd probably want to open a modal and play the video.
    <ReactPlayer  url={trailer.videoUrl}
  controls
  width="100%"
  height="100%"/>

  
  }
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Paginate: show 6 dates at a time
  const visibleDates = availableDates.slice(weekOffset * 6, weekOffset * 6 + 6);
  const canGoPrev = weekOffset > 0;
  const canGoNext = (weekOffset + 1) * 6 < availableDates.length;

  

  const formatDateLabel = (dateKey) => {
    const d = new Date(dateKey);
    return { day: DAYS[d.getDay()], date: d.getDate() };
  };

  const handleDateSelect = (dateKey) => {
    setSelectedDateKey(dateKey);
    // auto-select first time slot of the new date
    setSelectedShowId(dummyDateTimeData[dateKey]?.[0]?.showId || null);
  };

  const handleBookNow = () => {
    if (selectedShowId) {
      navigate(`/movie/${id}/date?showId=${selectedShowId}`);
    }
  };
  // -------------------------

  if (!movie) return <p className="text-white p-8">Movie not found</p>;

  const language = movie.original_language || "ENGLISH";
  const rating = movie.vote_average ? (movie.vote_average / 2).toFixed(1) : "4.5";
  const duration = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "2h 19m";
  const genres = movie.genres?.map(g => g.name).join(" | ") || "Action | Adventure";
  const releaseDate = movie.release_date;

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
            <button onClick={()=> handleTrailerClick(trailers)} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1e1e1e] border border-[#333] text-sm font-semibold hover:bg-[#2a2a2a] transition-colors cursor-pointer">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
              </svg>
              Watch Trailer
            </button>

            {/* Buy Tickets */}
            <Link to={`/movie/${id}/date`}>
             <button className="px-7 py-3 rounded-xl bg-[#e8375a] text-sm font-bold hover:bg-[#cf2e4e] transition-colors cursor-pointer">
              Buy Tickets
            </button>
            </Link>
           

            <button onClick={() => { SetIsFavorite(!isFavorite); handldeFavorite(movie); }}>
              {isFavorite ? <Heart color="#f00000" /> : <Heart />}
            </button>

          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-10">
        <div className="h-px bg-[#222]" />
      </div>

      {/* ── Choose Date Section ── */}
      {availableDates.length > 0 && (
        <div className="max-w-5xl mx-auto px-10 py-12">
          <div className="bg-[#1a0810] border border-[#2e1020] rounded-2xl px-8 py-7">

            {/* Top row: date picker + Book Now */}
            <div className="flex items-center justify-between gap-8">

              {/* Left: label + date chips */}
              <div className="flex-1">
                <p className="text-sm font-bold text-white mb-5">Choose Date</p>

                <div className="flex items-center gap-2">

                  {/* Prev arrow */}
                  <button
                    onClick={() => setWeekOffset(w => w - 1)}
                    disabled={!canGoPrev}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-[#2a1020] hover:bg-[#3a1830] disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 text-white" />
                  </button>

                  {/* Date chips */}
                  <div className="flex gap-2">
                    {visibleDates.map((dateKey) => {
                      const { day, date } = formatDateLabel(dateKey);
                      const isSelected = selectedDateKey === dateKey;
                      return (
                        <button
                          key={dateKey}
                          onClick={() => handleDateSelect(setSelectedTrailer())}
                          className={`flex flex-col items-center justify-center w-14 h-16 rounded-xl text-xs font-semibold transition-all cursor-pointer
                            ${isSelected
                              ? "bg-[#e8375a] text-white shadow-[0_4px_20px_rgba(232,55,90,0.4)]"
                              : "bg-[#2a1020] text-gray-300 hover:bg-[#3a1830]"
                            }`}
                        >
                          <span className="text-[11px] font-normal opacity-80 mb-0.5">{day}</span>
                          <span className="text-lg font-bold leading-none">{date}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Next arrow */}
                  <button
                    onClick={() => setWeekOffset(w => w + 1)}
                    disabled={!canGoNext}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-[#2a1020] hover:bg-[#3a1830] disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>

                </div>
              </div>

              {/* Book Now */}
              <button
                onClick={handleBookNow}
                disabled={!selectedShowId}
                className="flex-shrink-0 px-10 py-4 rounded-full bg-[#e8375a] text-sm font-bold hover:bg-[#cf2e4e] active:scale-95 disabled:opacity-40 transition-all cursor-pointer whitespace-nowrap shadow-[0_4px_24px_rgba(232,55,90,0.35)]"
              >
                Book Now
              </button>

            </div>

            
                </div>
              </div>
            )}

             <div className="bg-[#1e1e1e] min-h-screen px-8 py-6 mt-20 ">
      <div className="flex items-center justify-between mb-6">
        <p className="text-white text-2xl font-bold">You Might Like</p>
       
       </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 ">
         {dummyShowsData.map(movie => (
          
          <Link to={`/movie/${movie.id}`} key= {movie.id} >
          <MovieCard key={movie.id} Movie={movie} />
          </Link>
        ))}
      </div>
    </div>

          </div>
      
        

 
  );
};

export default MovieDetail;