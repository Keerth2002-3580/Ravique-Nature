import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Heart, MapPin, CheckCircle, ShoppingBag, User, Mail, Calendar, TrendingUp, Clock } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/currency';

const Dashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist } = useWishlist();
  const [orders, setOrders] = useState([]);
  const [savedAddresses, setSavedAddresses] = useState([]);

  // Auth guard
  useEffect(() => {
    if (!user || !localStorage.getItem('auth_token')) {
      navigate('/login', { state: { from: '/dashboard', message: 'Please login to access your dashboard' } });
    }
  }, [user, navigate]);

  // Load orders from localStorage
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders);
  }, []);

  // Load saved addresses (mock data for now)
  useEffect(() => {
    const addresses = JSON.parse(localStorage.getItem('saved_addresses') || '[]');
    setSavedAddresses(addresses);
  }, []);

  if (!user) {
    return null;
  }

  const recentOrders = orders.slice(0, 3);
  const wishlistPreview = wishlist.slice(0, 4);

  const stats = [
    {
      icon: Package,
      label: 'Total Orders',
      value: orders.length,
      color: 'emerald',
      link: '/orders'
    },
    {
      icon: Heart,
      label: 'Wishlist Items',
      value: wishlist.length,
      color: 'red',
      link: '/wishlist'
    },
    {
      icon: MapPin,
      label: 'Saved Addresses',
      value: savedAddresses.length,
      color: 'gold',
      link: '#'
    },
    {
      icon: CheckCircle,
      label: 'Account Status',
      value: 'Active',
      color: 'emerald',
      link: '#'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-gold/10 text-gold-dark dark:text-gold';
      case 'processing':
        return 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400';
      case 'shipped':
        return 'bg-emerald/10 text-emerald-dark dark:text-emerald-light';
      case 'delivered':
        return 'bg-emerald/20 text-emerald-dark dark:text-emerald';
      default:
        return 'bg-sage/10 text-forest dark:text-sage';
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="section-title mb-2">
            Welcome back, {user.fullName || user.name}!
          </h1>
          <p className="text-text-muted dark:text-text-dark-muted">
            Manage your orders, wishlist, and account settings
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={stat.link}
                  className="card-premium p-6 hover:shadow-soft-xl transition-all duration-300 block"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-${stat.color}/10 dark:bg-${stat.color}/20 flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 text-${stat.color}`} strokeWidth={2} />
                    </div>
                    <TrendingUp className="w-4 h-4 text-emerald" />
                  </div>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-forest dark:text-text-dark-primary">
                    {stat.value}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Orders & Wishlist */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card-premium p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary flex items-center gap-2">
                  <Package className="w-6 h-6 text-emerald" />
                  Recent Orders
                </h2>
                {orders.length > 0 && (
                  <Link
                    to="/orders"
                    className="text-sm text-emerald hover:text-emerald-dark transition-colors font-medium relative z-10 pointer-events-auto"
                  >
                    View All
                  </Link>
                )}
              </div>

              {recentOrders.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
                    <Package className="w-10 h-10 text-text-muted" strokeWidth={1.5} />
                  </div>
                  <p className="text-text-muted dark:text-text-dark-muted mb-4">
                    No orders yet
                  </p>
                  <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Browse Shop</span>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.orderId}
                      className="p-4 bg-sage/10 dark:bg-sage/5 rounded-2xl hover:bg-sage/20 dark:hover:bg-sage/10 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-bold text-forest dark:text-text-dark-primary">
                            Order #{order.orderId}
                          </p>
                          <p className="text-sm text-text-muted dark:text-text-dark-muted flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(order.orderDate).toLocaleDateString('en-LK', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-emerald">
                            {formatPrice(order.total)}
                          </p>
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-muted dark:text-text-dark-muted">
                        <Package className="w-4 h-4" />
                        <span>{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Wishlist Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card-premium p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary flex items-center gap-2">
                  <Heart className="w-6 h-6 text-red-500" />
                  Wishlist
                </h2>
                {wishlist.length > 0 && (
                  <Link
                    to="/wishlist"
                    className="text-sm text-emerald hover:text-emerald-dark transition-colors font-medium relative z-10 pointer-events-auto"
                  >
                    View All
                  </Link>
                )}
              </div>

              {wishlistPreview.length === 0 ? (
                <div className="text-center py-8">
                  <Heart className="w-12 h-12 mx-auto mb-3 text-text-muted" strokeWidth={1.5} />
                  <p className="text-text-muted dark:text-text-dark-muted">
                    Your wishlist is empty
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {wishlistPreview.map((item) => (
                    <div
                      key={item.id}
                      className="relative group bg-sage/10 dark:bg-sage/5 rounded-2xl p-3 hover:bg-sage/20 dark:hover:bg-sage/10 transition-colors"
                    >
                      <Link to={`/product/${item.id}`}>
                        <div className="aspect-square rounded-xl overflow-hidden mb-2 bg-background-card dark:bg-background-dark-card">
                          <img
                            src={item.image}
                            alt={item.title || item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <p className="text-sm font-semibold text-forest dark:text-text-dark-primary line-clamp-1">
                          {item.title || item.name}
                        </p>
                        <p className="text-sm font-bold text-emerald">
                          {formatPrice(item.price)}
                        </p>
                      </Link>
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white dark:bg-background-dark-card shadow-soft flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Heart className="w-4 h-4 text-red-500 fill-current" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column - Profile */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="card-premium p-6 sticky top-24"
            >
              <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary mb-6 flex items-center gap-2">
                <User className="w-6 h-6 text-emerald" />
                Profile
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-emerald" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-muted dark:text-text-dark-muted mb-1">
                      Full Name
                    </p>
                    <p className="font-semibold text-forest dark:text-text-dark-primary">
                      {user.fullName || user.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-emerald" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-muted dark:text-text-dark-muted mb-1">
                      Email Address
                    </p>
                    <p className="font-semibold text-forest dark:text-text-dark-primary break-all">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-emerald" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-muted dark:text-text-dark-muted mb-1">
                      Member Since
                    </p>
                    <p className="font-semibold text-forest dark:text-text-dark-primary">
                      {new Date().toLocaleDateString('en-LK', {
                        year: 'numeric',
                        month: 'long'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/profile"
                className="w-full btn-secondary text-center block relative z-10 pointer-events-auto"
              >
                Edit Profile
              </Link>

              <div className="mt-6 pt-6 border-t border-sage/20 dark:border-sage/10">
                <div className="space-y-3">
                  <Link
                    to="/orders"
                    className="relative z-10 pointer-events-auto flex items-center gap-3 p-3 rounded-2xl hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors text-forest dark:text-text-dark-primary"
                  >
                    <Package className="w-5 h-5 text-emerald" />
                    <span className="font-medium">My Orders</span>
                  </Link>
                  <Link
                    to="/wishlist"
                    className="relative z-10 pointer-events-auto flex items-center gap-3 p-3 rounded-2xl hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors text-forest dark:text-text-dark-primary"
                  >
                    <Heart className="w-5 h-5 text-red-500" />
                    <span className="font-medium">My Wishlist</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
