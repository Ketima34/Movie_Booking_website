import React from 'react'
import MovieCard from '../components/MovieCard'
 import {Link} from 'react-router-dom'

const Favorite = ({ favorite = [] }) => {
 if (!Array.isArray(favorite) || favorite.length === 0){
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-white text-center">
        <p className="text-xl">No favorite movies yet.</p>
        <p className="text-sm text-gray-300 ">
          Add movies to favorites, or check your movie list.
        </p>
      </div>
    );
  }

  return ( 
    
    <div className='ml-60 mt-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5'>

       {favorite.map((movie) => (
  <Link to={`/movie/${movie.id}`} key={movie.id}>
    <MovieCard Movie={movie} />
  </Link>
))}
    </div>
     
    
  );
};

export default Favorite