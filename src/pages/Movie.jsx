import React from 'react'
import MovieCard from '../components/MovieCard'
import { dummyShowsData } from "../assets/assets";
import {  useLocation } from 'react-router-dom'

const Movie = () => {
  const isInMoovie = useLocation().pathname.startsWith('/movie')
  return (
    <div className="bg-[#1e1e1e] min-h-screen px-8 py-6 mt-20 ">
      <div className="flex items-center justify-between mb-6">
        <p className="text-white text-2xl font-bold">Now Showing</p>
        {!isInMoovie && <button className="text-white text-sm flex items-center gap-1 hover:text-pink-400 transition-colors">
          View All <span>→</span>
        </button>}
        
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 ">
        {dummyShowsData.map(movie => (
          <MovieCard key={movie.id} Movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Movie