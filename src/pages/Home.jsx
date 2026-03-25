import React from 'react'
import HeroSection from '../components/HeroSection'
import Navbar from '../components/Navbar'
import Movie from './Movie'
import TrailerSection from '../components/TrailerSection'
export const Home = () => {
  return (
    <>
       <HeroSection/>
       <Movie/>
       <TrailerSection/>
    </>
   
  )
}
