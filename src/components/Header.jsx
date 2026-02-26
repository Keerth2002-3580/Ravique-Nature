import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Heart, ShoppingCart, Search, ChevronDown, Sun, Moon, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user } = useUser();
  const { isDark, toggleTheme } = useTheme();
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { pathname } = location;
  const isLoginPage = pathname === '/login';
  const isRegisterPage = pathname === '/register';

  const categories = [
    'Indoor Plants',
    'Gardening Tools',
    'Organic Seeds',
    'Eco Home & Living',
    'Natural Skincare',
    'Herbal & Wellness'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background-card/80 dark:bg-background-dark-card/80 backdrop-blur-xl border-b border-sage/20 dark:border-sage/10 shadow-soft">
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="flex items-center justify-between gap-12 h-[72px]">
          
          {/* LEFT: Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-forest to-emerald rounded-2xl flex items-center justify-center shadow-soft-md group-hover:shadow-soft-lg transition-all duration-300">
              <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-forest dark:text-text-dark-primary tracking-tight leading-none">
                Natural Plantation
              </span>
              <span className="text-[9px] text-text-muted dark:text-text-dark-muted font-medium tracking-widest uppercase mt-1">
                Premium Quality
              </span>
            </div>
          </Link>

          {/* CENTER: Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
            <div className="relative group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for plants, seeds, and natural products..."
                className="input-field h-11"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest dark:bg-emerald hover:bg-forest-dark dark:hover:bg-emerald-dark flex items-center justify-center transition-all duration-300 hover:scale-105"
                aria-label="Search"
              >
                <Search className="w-4 h-4 text-white" strokeWidth={2.5} />
              </button>
            </div>
          </form>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-8">
            
            {/* Categories */}
            <div className="relative">
              <button
                onClick={() => setShowCategories(!showCategories)}
                className="flex items-center gap-1.5 text-sm font-medium text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-colors duration-300"
              >
                <span>Categories</span>
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-300 ${showCategories ? 'rotate-180' : ''}`}
                  strokeWidth={2}
                />
              </button>
              
              {showCategories && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowCategories(false)}
                  />
                  <div className="absolute top-full right-0 mt-3 w-48 bg-background-card dark:bg-background-dark-card backdrop-blur-xl rounded-2xl shadow-soft-xl border border-sage/20 dark:border-sage/10 py-2 z-50">
                    {categories.map((category) => (
                      <Link
                        key={category}
                        to={`/shop?category=${encodeURIComponent(category)}`}
                        onClick={() => setShowCategories(false)}
                        className="block px-4 py-2.5 hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors duration-200 text-forest dark:text-text-dark-primary text-sm"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 hover:scale-110"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5" strokeWidth={2} />
              ) : (
                <Moon className="w-5 h-5" strokeWidth={2} />
              )}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 hover:scale-110"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" strokeWidth={2} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-emerald text-white text-[10px] rounded-full flex items-center justify-center font-semibold shadow-soft">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 hover:scale-110"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={2} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-emerald text-white text-[10px] rounded-full flex items-center justify-center font-semibold shadow-soft">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* Auth Button - Dynamic Login/Register Toggle */}
            {user ? (
              <Link
                to="/dashboard"
                className="btn-primary text-sm py-2"
              >
                Dashboard
              </Link>
            ) : (
              <button
                onClick={() => navigate(isLoginPage ? '/register' : '/login')}
                className="btn-primary text-sm py-2"
              >
                {isLoginPage ? 'Register' : 'Login'}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
