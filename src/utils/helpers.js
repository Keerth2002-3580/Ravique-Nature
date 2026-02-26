export const formatPrice = (price) => {
  return `LKR ${price.toLocaleString('en-LK')}`
}

export const currencySymbol = 'LKR'

export const calculateDiscount = (price, discount) => {
  return price - (price * discount / 100)
}

export const getDeliveryDate = (days = 5) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toLocaleDateString('en-IN', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  })
}

export const getStockStatus = (stock) => {
  if (stock === 0) return { text: 'Out of Stock', color: 'text-green-800' }
  if (stock < 10) return { text: `Only ${stock} left!`, color: 'text-green-600' }
  if (stock < 50) return { text: 'Limited Stock', color: 'text-green-500' }
  return { text: 'In Stock', color: 'text-green-600' }
}

export const getBadgeColor = (badge) => {
  const colors = {
    HOT: 'bg-green-600',
    SALE: 'bg-green-500',
    NEW: 'bg-emerald-500'
  }
  return colors[badge] || 'bg-green-400'
}

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const validatePhone = (phone) => {
  return /^[6-9]\d{9}$/.test(phone)
}

export const validatePincode = (pincode) => {
  return /^\d{6}$/.test(pincode)
}
