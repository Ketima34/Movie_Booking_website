import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Get all registered users
  const getRegisteredUsers = () => {
    try {
      const users = localStorage.getItem('registeredUsers')
      return users ? JSON.parse(users) : []
    } catch (error) {
      console.error('Error getting registered users:', error)
      return []
    }
  }

  // Register a new user during signup
  const registerUser = (userData) => {
    try {
      const registeredUsers = getRegisteredUsers()
      
      // Check if email already exists
      const emailExists = registeredUsers.some(u => u.email === userData.email)
      if (emailExists) {
        return { success: false, message: 'Email already registered' }
      }

      // Add new user to registered users
      registeredUsers.push({
        ...userData,
        registeredAt: new Date().toISOString()
      })
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers))
      return { success: true, message: 'User registered successfully' }
    } catch (error) {
      console.error('Error registering user:', error)
      return { success: false, message: 'Registration failed' }
    }
  }

  // Verify user exists and password matches before login
  const verifyUser = (email, password) => {
    try {
      const registeredUsers = getRegisteredUsers()
      const user = registeredUsers.find(u => u.email === email)

      if (!user) {
        return { success: false, message: 'Email not found. Please sign up first.' }
      }

      // Simple password check (in production, use hashed passwords)
      if (user.password !== password) {
        return { success: false, message: 'Incorrect password' }
      }

      return { success: true, user }
    } catch (error) {
      console.error('Error verifying user:', error)
      return { success: false, message: 'Verification failed' }
    }
  }

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, registerUser, verifyUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
