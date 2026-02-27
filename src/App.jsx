import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { UserProvider } from './context/UserContext'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Toast from './components/Toast'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import OrderTracking from './pages/OrderTracking'
import FlashSale from './pages/FlashSale'
import NotFound from './pages/NotFound'

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <WishlistProvider>
            <Router>
              <ScrollToTop />
              <Toast />
              <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background text-text-primary dark:text-text-dark-primary transition-colors duration-300" style={{ background: 'var(--app-background)' }}>
                <style>{`
                  :root {
                    --app-background: #F5F5F0;
                  }
                  .dark {
                    --app-background: linear-gradient(135deg, #0F2F26, #1A3A32);
                  }
                  
                  /* Mobile-first: Ensure full width */
                  @media (max-width: 767px) {
                    body, html, #root {
                      width: 100% !important;
                      max-width: 100% !important;
                      overflow-x: hidden !important;
                    }
                  }
                `}</style>
                <Routes>
                  <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/orders" element={<OrderTracking />} />
                    <Route path="/flash-sale" element={<FlashSale />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </div>
            </Router>
          </WishlistProvider>
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

export default App
