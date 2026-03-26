import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu as MenuIcon, Search as SearchIcon, X as XIcon } from 'lucide-react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5'>

      {/* LOGO */}
      <Link to='/' className='max-md:flex-1'>
        <img src={assets.logo} alt="logo" className='w-36 h-auto' />
      </Link>

      {/* MENU */}
      <div
        className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-8 md:px-8 py-3 max-md:h-screen md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-md:w-full' : 'max-md:w-0'
        }`}
      >

        {/* CLOSE ICON */}
        <XIcon
          onClick={() => setIsMenuOpen(false)}
          className='md:hidden absolute top-5 right-5 w-6 h-6 cursor-pointer'
        />

        <Link to='/' onClick={() => setIsMenuOpen(false)}>Home</Link>
        <Link to='/movie' onClick={() => setIsMenuOpen(false)}>Movies</Link>
        <Link to='/theaters' onClick={() => setIsMenuOpen(false)}>Theaters</Link>
        <Link to='/my-booking' onClick={() => setIsMenuOpen(false)}>My Booking</Link>
        <Link to='/' onClick={() => setIsMenuOpen(false)}>Releases</Link>
        <Link to='/favorite' onClick={() => setIsMenuOpen(false)}>Favorites</Link>
      </div>

      {/* RIGHT SIDE */}
      <div className='flex items-center gap-8'>
        <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer' />
        <button className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
          Login
        </button>
      </div>

      {/* MENU ICON */}
      <MenuIcon
        onClick={() => setIsMenuOpen(true)}
        className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer'
      />
    </div>
  )
}

export default Navbar