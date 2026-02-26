import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used within UserProvider')
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  const login = (email, password) => {
    const userData = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      wallet: 500
    }
    setUser(userData)
    return userData
  }

  const register = (email, password, name) => {
    const userData = {
      id: Date.now(),
      email,
      name,
      wallet: 500
    }
    setUser(userData)
    return userData
  }

  const logout = () => {
    setUser(null)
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
