import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  return (
    <div className='h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black'>
      <div className='w-full max-w-md p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl shadow-rose-400/40 transition'>
        <h2 className='text-3xl font-bold mb-6 text-center text-white'>
          Welcome To QuickShow
        </h2>
        <form className='space-y-5'>
          <div>
            <label className='block text-gray-300 mb-2'>Email:</label>
            <input
              type='email'
              className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
              placeholder='Enter your email'
            />
          </div>

          <div>
            <label className='block text-gray-300 mb-2'>Password:</label>
            <input
              type='password'
              className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
              placeholder='Enter your password'
            />
          </div>

          <div>
            <label className='block text-gray-300 mb-2'>Confirm Password:</label>
            <input
              type='password'
                className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
                placeholder='Confirm your password'
            />
          </div>
        <Link to='/'> 
        
     
          <button
            type='submit'
            className='w-full py-2 bg-red-500 hover:bg-red-500 transition-all duration-300 rounded-full font-semibold text-white shadow-lg hover:shadow-red-500/50'
          >
           Sign Up
          </button>
   </Link>
          <p className='text-center text-sm text-gray-300'>
            Already have an account?{' '}
            <a href='/login' className='text-red-400 hover:underline font-medium'>
              Log In
            </a>
          </p>

        </form>
      </div>
    </div>
  )
}

export default SignUp