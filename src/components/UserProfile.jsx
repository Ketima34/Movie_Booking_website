import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { LogOut, User, Settings } from 'lucide-react'

const UserProfile = () => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  if (!user) return null

  return (
    <div className='relative' ref={dropdownRef}>
      {/* User Name Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='px-6 py-2 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-white font-medium capitalize transition flex items-center gap-2'
      >
        <span>{user.name}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 14l-7 7m0 0l-7-7m7 7V3' />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className='absolute right-0 mt-2 w-56 bg-black/95 border border-white/20 rounded-lg shadow-xl backdrop-blur-lg overflow-hidden z-50'>
          {/* User Info Header */}
          <div className='px-4 py-4 border-b border-white/10'>
            <p className='text-gray-400 text-sm'>Logged in as</p>
            <p className='text-white font-semibold capitalize'>{user.name}</p>
            <p className='text-gray-400 text-sm break-all'>{user.email}</p>
          </div>

          {/* Menu Items */}
          <div className='py-2'>
            <button
              onClick={() => {
                setIsOpen(false)
                // Navigate to profile page if you have one
                window.location.href = '/profile'
              }}
              className='w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 transition'
            >
              <User className='w-4 h-4' />
              <span>View Profile</span>
            </button>

            <button
              onClick={() => {
                setIsOpen(false)
                // Navigate to settings if you have one
                window.location.href = '/settings'
              }}
              className='w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 transition'
            >
              <Settings className='w-4 h-4' />
              <span>Settings</span>
            </button>

            <div className='my-2 border-t border-white/10' />

            <button
              onClick={handleLogout}
              className='w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/20 transition'
            >
              <LogOut className='w-4 h-4' />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserProfile
