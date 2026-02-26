import { useState, useEffect } from 'react'
import couponsData from '../data/coupons.json'

const CouponModal = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenModal = sessionStorage.getItem('couponModalSeen')
      if (!hasSeenModal) {
        setShow(true)
        sessionStorage.setItem('couponModalSeen', 'true')
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 relative animate-slide-in">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-2xl hover:text-primary"
        >
          ×
        </button>
        
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold mb-2">Special Offers!</h2>
          <p className="text-gray-600 dark:text-gray-400">Use these coupons to save more</p>
        </div>
        
        <div className="space-y-3">
          {couponsData.slice(0, 3).map(coupon => (
            <div key={coupon.code} className="border border-dashed border-primary rounded-lg p-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-primary">{coupon.code}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{coupon.description}</p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(coupon.code)
                    alert('Coupon copied!')
                  }}
                  className="text-xs bg-primary text-white px-3 py-1 rounded"
                >
                  COPY
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <button
          onClick={() => setShow(false)}
          className="w-full mt-6 btn-primary"
        >
          Start Shopping
        </button>
      </div>
    </div>
  )
}

export default CouponModal
