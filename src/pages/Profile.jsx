import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, User, Calendar } from 'lucide-react'

const Profile = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-black'>
        <div className='text-center p-6'>
          <p className='text-white text-xl mb-4'>Please login to view your profile</p>
          <button
            onClick={() => navigate('/login')}
            className='px-8 py-3 bg-red-500 hover:bg-red-600 transition rounded-full font-medium text-white'
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='relative min-h-screen bg-black text-white overflow-hidden'>

      {/* Glow Background */}
      <div className='absolute inset-0 bg-gradient-radial from-red-500/10 via-transparent to-transparent'></div>

      <div className='relative pt-32 pb-20 max-w-3xl mx-auto px-6'>

        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className='flex items-center gap-2 text-gray-400 hover:text-white transition mb-10'
        >
          <ArrowLeft className='w-5 h-5' />
          Back to Home
        </button>

        {/* Profile Card */}
        <div className='
          relative
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-3xl
          p-8 md:p-12
          shadow-xl shadow-red-500/10
          hover:scale-[1.01]
          transition
        '>

          {/* Header */}
          <div className='text-center mb-10'>
            <div className='w-24 h-24 mx-auto mb-5 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg shadow-red-500/30'>
              <User className='w-12 h-12 text-white' />
            </div>

            <h1 className='text-4xl font-bold capitalize'>
              {user.name}
            </h1>

            <p className='text-gray-400 text-sm uppercase tracking-widest mt-2'>
              QuickShow Profile
            </p>
          </div>

          {/* Info Section */}
          <div className='space-y-4 mb-10'>

            {/* Email */}
            <div className='flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl'>
              <Mail className='w-5 h-5 text-red-400' />
              <div>
                <p className='text-gray-400 text-sm'>Email</p>
                <p className='text-white break-all'>{user.email}</p>
              </div>
            </div>

            {/* Last Login */}
            {user.loginTime && (
              <div className='flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl'>
                <Calendar className='w-5 h-5 text-red-400' />
                <div>
                  <p className='text-gray-400 text-sm'>Last Login</p>
                  <p className='text-white'>
                    {new Date(user.loginTime).toLocaleString()}
                  </p>
                </div>
              </div>
            )}

            {/* Signup */}
            {user.signupTime && (
              <div className='flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl'>
                <Calendar className='w-5 h-5 text-red-400' />
                <div>
                  <p className='text-gray-400 text-sm'>Account Created</p>
                  <p className='text-white'>
                    {new Date(user.signupTime).toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </div>


          {/* Stats */}
          <div className='grid grid-cols-3 gap-4 mb-10'>
            {[
              { label: 'Bookings', value: 0 },
              { label: 'Favorites', value: 0 },
              { label: 'Status', value: 'Active' }
            ].map((item, i) => (
              <div
                key={i}
                className='text-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition'
              >
                <p className='text-xl font-bold text-red-400'>{item.value}</p>
                <p className='text-gray-400 text-sm'>{item.label}</p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className='flex gap-4'>
            <button
              onClick={() => navigate('/my-booking')}
              className='flex-1 py-3 bg-red-500 hover:bg-red-600 transition rounded-full font-semibold'
            >
              My Bookings
            </button>

            <button
              onClick={() => navigate('/favorite')}
              className='flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 transition rounded-full font-semibold'
            >
              Favorites
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Profile
