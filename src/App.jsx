import React, { useState, useEffect } from 'react';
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

  // --- 1. LOCAL STORAGE FOR BOOKINGS ---
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem("movie_bookings");
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  // --- 2. LOCAL STORAGE FOR FAVORITES ---
  const [favorite, setFavorite] = useState(() => {
    const savedFavorites = localStorage.getItem("favorite");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // --- 3. EFFECTS TO UPDATE STORAGE ---
  useEffect(() => {
    localStorage.setItem("movie_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("favorite", JSON.stringify(favorite));
  }, [favorite]);

  // --- 4. HANDLER FUNCTIONS ---

  // Logic to add a new booking
  const addBooking = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  // Logic to toggle Favorites (Adds if missing, removes if already there)
  const handleFavorite = (movie) => {
    setFavorite((prev) => {
      const isAlreadyFavorite = prev.find((item) => item.id === movie.id);
      if (isAlreadyFavorite) {
        // Remove from favorite
        return prev.filter((item) => item.id !== movie.id);
      } else {
        // Add to favorite
        return [...prev, movie];
      }
    });
  };

  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-black">
      <Toaster position="top-center" reverseOrder={false} />

      {!isAdmin && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie' element={<Movie />} />

        {/* Passing handleFavorite and the favorite list to check status */}
        <Route
          path='/movie/:id'
          element={<MovieDetail handleFavorite={handleFavorite} favoriteList={favorite} />}
        />

        {/* Passing addBooking to the seat selection layout */}
        <Route
          path='/movie/:id/date'
          element={<SeatLayout onCheckout={addBooking} />}
        />

        {/* Passing the dynamic bookings array to show the list */}
        <Route
          path='/my-booking'
          element={<MyBooking bookings={bookings} />}
        />

        {/* Passing the favorite list to the Favorite page */}
        <Route
          path='/favorite'
          element={<Favorite favorite={favorite} handleFavorite={handleFavorite} />}
        />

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
