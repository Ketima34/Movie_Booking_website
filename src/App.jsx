import React, { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages & Components
import Home from './pages/Home';
import Movie from './pages/Movie';
import MovieDetail from './pages/MovieDetail';
import SeatLayout from './pages/seatLayout';
import MyBooking from './pages/myBooking';
import Favorite from './pages/Favorite';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const App = () => {
  const location = useLocation();
  const [bookings, setBookings] = useState([]);

  // 2. Logic to append a new booking to the dynamic list
  const addBooking = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  // Check if we are in admin view to hide Nav/Footer
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-black">
      <Toaster position="top-center" reverseOrder={false} />
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie' element={<Movie />} />

        {/* Dynamic Route for Movie Details */}
        <Route path='/movie/:id' element={<MovieDetail />} />

        {/* Dynamic Route for Seat Selection - Passing the addBooking function */}
        <Route
          path='/movie/:id/date'
          element={<SeatLayout onCheckout={addBooking} />}
        />

        {/* My Bookings Page - Passing the dynamic bookings array */}
        <Route
          path='/my-booking'
          element={<MyBooking bookings={bookings} />}
        />

        <Route path='/favorite' element={<Favorite />} />

        {/* Fallback for theaters if accessed directly */}
        <Route
          path="/theaters"
          element={<SeatLayout onCheckout={addBooking} />}
        />
      </Routes>

      {!isAdmin && <Footer />}
    </div>
  );
};

export default App;
