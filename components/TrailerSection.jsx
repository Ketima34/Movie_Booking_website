import React, { useState } from 'react'
import { dummyTrailers } from "../assets/assets";
import ReactPlayer from 'react-player';

const TrailerSection = () => {

  const [selectedTrailer, setSelectedTrailer] = useState(dummyTrailers[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const Trailer = dummyTrailers.map((movie) => (
    <div
      key={movie.videoUrl}
      onClick={() => {
        setSelectedTrailer(movie);
        setIsPlaying(false);
      }}
      className="cursor-pointer"
    >
      <img src={movie.image} alt="" className='w-[160px] h-[65px]' />
    </div>
  ));

  return (
    <div>
           <p className='text-white text-2xl font-bold justify-items-start ml-7'> Trailers</p>

       <div className='flex flex-col items-center justify-center'>
    
      {/* MAIN DISPLAY */}
      <div className="w-[640px] h-[320px]">

        {isPlaying ? (
         <ReactPlayer
  url={selectedTrailer.videoUrl}
  controls
  width="100%"
  height="100%"
 />
        ) : (
          <img
            src={selectedTrailer.image}
            alt=""
            className='w-full h-full cursor-pointer'
            onClick={() => setIsPlaying(true)}
          />
        )}

      </div>

      {/* TRAILER LIST */}
      <div className='flex gap-3 mt-4'>
        {Trailer}
      </div>

    </div>
    </div>
   
  );
}

export default TrailerSection;