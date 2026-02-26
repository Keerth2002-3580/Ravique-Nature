import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used within UserProvider')
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user')
    return saved ? JSON.parse(saved) : null
  })

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('auth_user')
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  const login = (email, password) => {
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    // Find user by email
    const foundUser = users.find(u => u.email === email)
    
    if (!foundUser) {
      throw new Error('No account found with this email')
    }
    
    if (foundUser.password !== password) {
      throw new Error('Incorrect password')
    }
    
    // Set auth data
    const userData = {
      id: foundUser.id,
      fullName: foundUser.fullName,
      email: foundUser.email
    }
    
    setUser(userData)
    localStorage.setItem('auth_user', JSON.stringify(userData))
    localStorage.setItem('auth_token', 'logged_in')
    
    return userData
  }

  const register = (fullName, email, password) => {
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    // Check if email already exists
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
      throw new Error('Email already registered')
    }
    
    // Create new user
    const newUser = {
      id: Date.now(),
      fullName,
      email,
      password, // Plain password for demo
      createdAt: new Date().toISOString()
    }
    
    // Save to users list
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))
    
    // Auto-login after registration
    const userData = {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email
    }
    
    setUser(userData)
    localStorage.setItem('auth_user', JSON.stringify(userData))
    localStorage.setItem('auth_token', 'logged_in')
    
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
    localStorage.removeItem('auth_token')
  }

  const placeOrder = (orderData) => {
    const newOrder = {
      id: `ORD${Date.now()}`,
      ...orderData,
      status: 'ordered',
      date: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
    }
    setOrders(prev => [newOrder, ...prev])
    return newOrder
  }

  return (
    <UserContext.Provider value={{
      user,
      orders,
      login,
      register,
      logout,
      placeOrder
    }}>
      {children}
    </UserContext.Provider>
  )
}
