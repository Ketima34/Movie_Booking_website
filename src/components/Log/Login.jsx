import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const SignUp = () => {
  const navigate = useNavigate()
  const { login, registerUser } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSignUp = async (e) => {
    e.preventDefault()

    const { name, email, password, confirmPassword } = formData

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      toast.error('Please fill in all fields')
      return
    }

    if (!email.includes('@')) {
      toast.error('Please enter a valid email')
      return
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setIsSubmitting(true)

    try {
      // Register the user
      const registration = registerUser({
        name,
        email,
        password // In production, hash this!
      })

      if (!registration.success) {
        toast.error(registration.message)
        setIsSubmitting(false)
        return
      }

      // Auto-login after successful signup
      const userData = {
        name,
        email,
        signupTime: new Date().toISOString(),
      }

      login(userData)
      toast.success(`Welcome, ${name}!`)
      navigate('/')
    } catch (error) {
      toast.error('Sign up failed. Please try again.')
      console.error('Sign up error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <div className='h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black'>
      <div className='w-full max-w-md p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl shadow-rose-400/40 transition'>
        <h2 className='text-3xl font-bold mb-6 text-center text-white'>
          Welcome To QuickShow
        </h2>
        <form className='space-y-5' onSubmit={handleSignUp}>
          <div>
            <label className='block text-gray-300 mb-2'>Full Name:</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
              placeholder='Enter your full name'
            />
          </div>

          <div>
            <label className='block text-gray-300 mb-2'>Email:</label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
              placeholder='Enter your email'
            />
          </div>

          <div>
            <label className='block text-gray-300 mb-2'>Password:</label>
            <input
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
              placeholder='Enter your password'
            />
          </div>


          <div>
            <label className='block text-gray-300 mb-2'>Confirm Password:</label>
            <input
              type='password'
              name='confirmPassword'
              value={formData.confirmPassword}
              onChange={handleChange}
              className='w-full px-4 py-2 rounded-lg bg-black/50 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition'
              placeholder='Confirm your password'
            />
          </div>

          <button
            type='submit'
            disabled={isSubmitting}
            className='w-full py-2 bg-red-500 hover:bg-red-600 disabled:bg-red-400 transition-all duration-300 rounded-full font-semibold text-white shadow-lg hover:shadow-red-500/50'
          >
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </button>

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
