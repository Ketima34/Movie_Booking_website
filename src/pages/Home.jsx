import React from 'react'
import Movie from './Movie.jsx'
import HeroSection from '../components/HeroSection.jsx'

const Home = () => {
  return (
    <div className='home-container'>
      <HeroSection />
      <Movie />
    </div>
  )
}

export default Home;
