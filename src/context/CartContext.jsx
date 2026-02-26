import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product, quantity = 1, selectedSize = null, selectedColor = null) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
      )
      
      if (existing) {
        return prev.map(item =>
          item.id === product.id && 
          item.selectedSize === selectedSize && 
          item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      
      return [...prev, { ...product, quantity, selectedSize, selectedColor }]
    })
  }

  const removeFromCart = (id, selectedSize, selectedColor) => {
    setCart(prev => prev.filter(item => 
      !(item.id === id && item.selectedSize === selectedSize && item.selectedColor === selectedColor)
    ))
  }

  const updateQuantity = (id, quantity, selectedSize, selectedColor) => {
    if (quantity < 1) return
    setCart(prev => prev.map(item =>
      item.id === id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
        ? { ...item, quantity }
        : item
    ))
  }

  const clearCart = () => setCart([])

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.price - (item.price * item.discount / 100)
      return total + (price * item.quantity)
    }, 0)
  }

  const getShippingTotal = () => {
    return cart.reduce((total, item) => total + (item.shippingFee * item.quantity), 0)
  }

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getShippingTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  )
}
