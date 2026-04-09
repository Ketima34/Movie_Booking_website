import React from 'react'
import MovieCard from '../components/MovieCard'
 import {Link} from 'react-router-dom'

const Favorite = ({ favoriteMovie = [] }) => {
  if (!Array.isArray(favoriteMovie) || favoriteMovie.length === 0) {
    return (
      <div className="text-white p-6 justify-center items-center flex flex-col gap-3 mt-20">
        <p className="text-xl">No favorite movies yet.</p>
        <p className="text-sm text-gray-300">Add movies to favorites, or check your movie list.</p>
      </div>
    );
  }

  return ( 
    
    <div className='ml-60 mt-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5'>

       {favoriteMovie.map((movie) => (
         <Link to={`/movie/${movie.id}`} key= {movie.id} >
          <MovieCard key={movie.id} Movie={movie} />
          </Link>
      ))}
    </div>
     
    
  );
};

export default Favorite