import { Route, Routes, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import Movie from './pages/Movie'
import MovieDetail from './pages/MovieDetail'
import SeatLayout from './pages/seatLayout'
import MyBooking from './pages/myBooking'
import Favorite from './pages/Favorite'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {  Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'


export const App = () => {
  let storedNames = [];
  try {
    const rawValue = localStorage.getItem("favorite");
    storedNames = rawValue ? JSON.parse(rawValue) : [];
    if (!Array.isArray(storedNames)) storedNames = [];
  } catch (error) {
    console.warn("Invalid favorite data in localStorage; reset to []", error);
    storedNames = [];
  }

  const [favorite, setFavorite] = useState(storedNames);

  function handldeFavorite(movieCard) {
      //  setFavorite(movieCard)
      setFavorite([...favorite,movieCard])   
     }


  useEffect(()=> {
    localStorage.setItem("favorite", JSON.stringify(favorite));
  }, [favorite]);
  //...



  const isAdmin = useLocation().pathname.startsWith('/admin')
  return (
    <>
    <Toaster/>
    {!isAdmin && <Navbar/> }    
    <Routes>
      <Route path='/' element = { <Home/> }/>
      <Route path='/movie' element = { <Movie/> }/>
      <Route path='/movie/:id' element = { <MovieDetail handldeFavorite={handldeFavorite} /> }/>
      <Route path='/movie/:id/date' element = { <SeatLayout/> }/>
      <Route path='/my-booking' element = { <MyBooking/> }/>
      <Route path='/favorite' element = { <Favorite favoriteMovie ={favorite}/> }/>
    </Routes>
    {!isAdmin && <Footer/>}
    </>
  )
}
