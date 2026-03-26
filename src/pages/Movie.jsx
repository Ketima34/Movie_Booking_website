import React from 'react'
import MovieCard from '../components/MovieCard'
import { dummyShowsData } from "../assets/assets";
import { useLocation, Link } from 'react-router-dom' // Added Link

const Movie = () => {
  const isInMoovie = useLocation().pathname.startsWith('/movie')

  return (
    <div className="bg-[#1e1e1e] min-h-screen px-8 py-6 mt-20 ">
      <div className="flex items-center justify-between mb-6">
        <p className="text-white text-2xl font-bold">Now Showing</p>
        {!isInMoovie && (
          <Link to="/movie" className="text-white text-sm flex items-center gap-1 hover:text-pink-400 transition-colors">
            View All <span>→</span>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 ">
        {dummyShowsData.map(movie => (
          /* Wrap the card in a Link pointing to the dynamic ID */
          <Link key={movie.id} to={`/movie/${movie.id}`}>
            <MovieCard Movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Movie
