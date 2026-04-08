import { Route, Routes, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import Movie from './pages/Movie'
import MovieDetail from './pages/MovieDetail'
import SeatLayout from './pages/seatLayout'
import MyBooking from './pages/myBooking'
import Favorite from './pages/Favorite'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {  Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'
//this is login page
import Login from './components/Log/Login'
import SignUp from './components/Log/SignUp'
import { AuthProvider } from './context/AuthContext'

export const App = () => {
  const location = useLocation();

  // FAVORITES
  const [favorite, setFavorite] = useState(() => {
    try {
      const saved = localStorage.getItem("favorite");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // BOOKINGS
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem("movie_bookings");
    return saved ? JSON.parse(saved) : [];
  });

  // SAVE TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("favorite", JSON.stringify(favorite));
  }, [favorite]);

  useEffect(() => {
    localStorage.setItem("movie_bookings", JSON.stringify(bookings));
  }, [bookings]);

  // HANDLERS
  const addBooking = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  const handleFavorite = (movie) => {
    setFavorite((prev) => {
      const exists = prev.find((item) => item.id === movie.id);
      return exists
        ? prev.filter((item) => item.id !== movie.id)
        : [...prev, movie];
    });
  };

  const isAdmin = location.pathname.startsWith('/admin')
  return (
    <AuthProvider>
      <Toaster/>
      {!isAdmin && <Navbar/> }    
        <Routes>
          <Route path='/' element = { <Home/> }/> 
          <Route path='/movie' element={<Movie />} />
          <Route path='/movie/:id' element={<MovieDetail handleFavorite={handleFavorite} />} />
          <Route path='/movie/:id/date' element={<SeatLayout onCheckout={addBooking} />} />
          <Route path='/my-booking' element={<MyBooking bookings={bookings} />}/>
          <Route path='/favorite' element={<Favorite favorite={favorite} handleFavorite={handleFavorite}/>} />
          <Route path='/theaters' element={<SeatLayout onCheckout={addBooking} />}></Route>
          <Route path='/profile' element={<Profile />} />
          <Route path='/login' element = { <Login/> }/>
          <Route path='/signup' element = { <SignUp/> }/>

        </Routes>


      {!isAdmin  && <Footer/>}
    </AuthProvider>
  )
}