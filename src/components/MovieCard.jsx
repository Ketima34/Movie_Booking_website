import React from 'react'
import { Link, Route, Router, Routes } from 'react-router-dom'
import MovieDetail from '../pages/MovieDetail'

const MovieTime = (a) => {
  const hours = Math.floor(a / 60)
  const mins = a % 60
  return `${hours}h ${mins}m`
}
const MovieCard = ({ Movie }) => {
  return (

    <div className="bg-[#2a2a2a] rounded-xl overflow-hidden flex flex-col ">
      <Link to="/movie/detail">
        {/* Poster Image */}
        <div className="w-full aspect-[4/3] overflow-hidden p-2 ">
          <img
            src={Movie.poster_path}
            alt={Movie.title}
            className="w-full h-full object-cove rounded-2xl  "
          />
        </div>
      </Link>
      <Routes>
        <Route path="/movie/detail" element={<MovieDetail Moviedetail={Movie} />} />
      </Routes>
      {/* Card Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Title */}
        <h3 className="text-white font-bold text-sm leading-snug line-clamp-2">
          {Movie.title}
        </h3>

        {/* Meta info */}
        <p className="text-gray-400 text-xs" key={Movie.genres.id}>
          {Movie.release_date.slice(0, 4)} · {Movie.genres.map(genre => genre.name).join(",")} · {MovieTime(Movie.runtime)}
        </p>

        {/* Footer: Button + Rating */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <button className="bg-[#e8436a] hover:bg-[#d03560] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors">
            Buy Ticket
          </button>
          <div className="flex items-center gap-1 text-yellow-400 text-xs font-semibold">
            <svg className="w-3.5 h-3.5 fill-yellow-400" viewBox="0 0 20 20">
              <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
            </svg>
            {Movie.vote_average.toFixed(1)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieCard