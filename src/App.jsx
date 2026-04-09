import React, { useState, useEffect } from 'react'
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
import Login from './components/Log/Login'
import SignUp from './components/Log/SignUp'
export const App = () => {
  const location = useLocation();

  // --- 1. LOCAL STORAGE FOR BOOKINGS ---
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem("movie_bookings");
    return savedBookings ? JSON.parse(savedBookings) : [];
  });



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




  useEffect(()=> {
    localStorage.setItem("favorite", JSON.stringify(favorite));
  }, [favorite]);


  // --- 3. EFFECTS TO UPDATE STORAGE ---
  useEffect(() => {
    localStorage.setItem("movie_bookings", JSON.stringify(bookings));
  }, [bookings]);

  // --- 4. HANDLER FUNCTIONS ---

  // Logic to add a new booking
  const addBooking = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  // Logic to toggle Favorites (Adds if missing, removes if already there)
    function handldeFavorite(movieCard) {
      //  setFavorite(movieCard)
      setFavorite([...favorite,movieCard])   
     }

  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-black">
      <Toaster position="top-center" reverseOrder={false} />

      {!isAdmin && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie' element={<Movie />} />

        <Route path='/movie/:id/date'element={<SeatLayout onCheckout={addBooking} />}/>
       <Route path="/theaters" element={<SeatLayout onCheckout={addBooking} />}/>
      
      <Route path='/movie/:id' element = { <MovieDetail handldeFavorite={handldeFavorite} /> }/>
      <Route path='/favorite' element = { <Favorite favoriteMovie ={favorite}/> }/>
      <Route path='/my-booking' element = { <MyBooking bookings={bookings} /> }/>
      <Route path='/Login' element = { <Login/> }/>
      <Route path='/Signup' element = { <SignUp/> }/>
      </Routes>   
           <Footer/>
           
    </div>
  );
};

export default App; 
