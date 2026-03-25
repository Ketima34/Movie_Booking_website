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

  const isAdmin = useLocation().pathname.startsWith('/admin')
  return (
    <>
    <Toaster/>
    {!isAdmin && <Navbar/> }    
    <Routes>
      <Route path='/' element = { <Home/> }/>
      <Route path='/movie' element = { <Movie/> }/>
      <Route path='/movie/:id' element = { <MovieDetail/> }/>
      <Route path='/movie/:id/date' element = { <SeatLayout/> }/>
      <Route path='/my-booking' element = { <MyBooking/> }/>
      <Route path='/favorite' element = { <Favorite/> }/>
      <Route path='/login' element = { <Login/> }/>
      <Route path='/signup' element = { <SignUp/> }/>
    </Routes>

    {!isAdmin  && <Footer/>}
    </>
  )
}
