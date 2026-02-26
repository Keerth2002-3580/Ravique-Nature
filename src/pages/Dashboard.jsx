import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { formatPrice } from '../utils/helpers'

const Dashboard = () => {
  const { user, logout } = useUser()
  const navigate = useNavigate()

  if (!user) {
    navigate('/login')
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <div className="text-4xl mb-3">👤</div>
          <h3 className="font-bold mb-2">Profile</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{user.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
        </div>

        <div className="card p-6">
          <div className="text-4xl mb-3">💰</div>
          <h3 className="font-bold mb-2">Wallet Balance</h3>
          <p className="text-2xl font-bold text-primary">{formatPrice(user.wallet)}</p>
        </div>

        <div className="card p-6">
          <div className="text-4xl mb-3">📦</div>
          <h3 className="font-bold mb-2">Orders</h3>
          <button
            onClick={() => navigate('/orders')}
            className="btn-primary mt-2"
          >
            View Orders
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/wishlist')}
            className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left"
          >
            <div className="text-2xl mb-2">❤️</div>
            <p className="font-bold">My Wishlist</p>
          </button>
          <button
            onClick={() => navigate('/orders')}
            className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-left"
          >
            <div className="text-2xl mb-2">📦</div>
            <p className="font-bold">Track Orders</p>
          </button>
          <button
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="p-4 border border-green-500 rounded-lg hover:bg-green-50 dark:hover:bg-green-900 text-left"
          >
            <div className="text-2xl mb-2">🚪</div>
            <p className="font-bold text-green-600">Logout</p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
