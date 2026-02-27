import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Heart, ShoppingCart, Search, ChevronDown, Sun, Moon, Leaf, LogOut, User as UserIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';
import { formatPrice } from '../utils/currency';
import productsData from '../data/products.json';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useUser();
  const { isDark, toggleTheme } = useTheme();
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  const { pathname } = location;
  const isLoginPage = pathname === '/login';
  const isRegisterPage = pathname === '/register';

  // Search autocomplete logic
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (searchQuery.trim().length > 0) {
      searchTimeoutRef.current = setTimeout(() => {
        const results = productsData
          .filter(p =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 6);
        setSearchResults(results);
        setShowSearchDropdown(true);
      }, 250);
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!showSearchDropdown || searchResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < searchResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
          handleSelectProduct(searchResults[selectedIndex]);
        } else {
          handleSearch(e);
        }
        break;
      case 'Escape':
        setShowSearchDropdown(false);
        setSelectedIndex(-1);
        break;
      default:
        break;
    }
  };

  const handleSelectProduct = (product) => {
    navigate(`/product/${product.id}`);
    setSearchQuery('');
    setShowSearchDropdown(false);
    setSelectedIndex(-1);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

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
      setShowSearchDropdown(false);
      setSelectedIndex(-1);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background-card/80 dark:bg-background-dark-card/80 backdrop-blur-xl border-b border-sage/20 dark:border-sage/10 shadow-soft">
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between gap-2 md:gap-12 h-14 md:h-[72px]">
          
          {/* LEFT: Brand */}
          <Link to="/" className="flex items-center gap-2 md:gap-3 group flex-shrink-0">
            <div className="w-9 h-9 md:w-11 md:h-11 bg-gradient-to-br from-forest to-emerald rounded-xl md:rounded-2xl flex items-center justify-center shadow-soft-md group-hover:shadow-soft-lg transition-all duration-300">
              <Leaf className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-base md:text-lg font-bold text-forest dark:text-text-dark-primary tracking-tight leading-none">
                <span className="font-extrabold">Ravique</span> <span className="font-normal">Nature</span>
              </span>
              <span className="text-[8px] md:text-[9px] text-text-muted dark:text-text-dark-muted font-medium tracking-widest uppercase mt-1">
                Premium Quality
              </span>
            </div>
          </Link>

          {/* CENTER: Search - Desktop Only */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative group w-full" ref={searchRef}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search for plants, seeds, and natural products..."
                className="input-field h-11 w-full"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-forest dark:bg-emerald hover:bg-forest-dark dark:hover:bg-emerald-dark flex items-center justify-center transition-all duration-300 hover:scale-105"
                aria-label="Search"
              >
                <Search className="w-4 h-4 text-white" strokeWidth={2.5} />
              </button>

              {/* Autocomplete Dropdown */}
              {showSearchDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-background-card dark:bg-background-dark-card rounded-2xl shadow-dark-card border border-sage/20 dark:border-sage/10 overflow-hidden z-50 max-h-[400px] overflow-y-auto">
                  {searchResults.length > 0 ? (
                    <div className="py-2">
                      {searchResults.map((product, index) => {
                        const discountedPrice = product.price * (1 - product.discount / 100);
                        return (
                          <button
                            key={product.id}
                            onClick={() => handleSelectProduct(product)}
                            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors text-left ${
                              index === selectedIndex ? 'bg-sage/10 dark:bg-sage/5' : ''
                            }`}
                          >
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-sm text-forest dark:text-text-dark-primary truncate">
                                {product.title}
                              </p>
                              <p className="text-xs text-text-muted dark:text-text-dark-muted">
                                {product.category}
                              </p>
                            </div>
                            <div className="flex-shrink-0 text-right">
                              <p className="font-bold text-sm text-emerald dark:text-emerald-light">
                                {formatPrice(product.discount > 0 ? discountedPrice : product.price)}
                              </p>
                              {product.discount > 0 && (
                                <p className="text-xs text-text-muted dark:text-text-dark-muted line-through">
                                  {formatPrice(product.price)}
                                </p>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-sm text-text-muted dark:text-text-dark-muted">
                        No products found
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </form>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-3 md:gap-8">
            
            {/* Search Icon - Mobile Only */}
            <button
              onClick={() => navigate('/shop')}
              className="md:hidden text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 p-2"
              aria-label="Search"
            >
              <Search className="w-5 h-5" strokeWidth={2} />
            </button>

            {/* Categories - Desktop Only */}
            <div className="relative hidden md:block">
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
              className="hidden md:block text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 hover:scale-110"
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
              className="relative text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 hover:scale-110 p-2"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" strokeWidth={2} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-emerald text-white text-[10px] rounded-full flex items-center justify-center font-semibold shadow-soft">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-forest dark:text-text-dark-primary hover:text-emerald dark:hover:text-emerald-light transition-all duration-300 hover:scale-110 p-2"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={2} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-emerald text-white text-[10px] rounded-full flex items-center justify-center font-semibold shadow-soft">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* Auth Button - Compact on Mobile */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 rounded-full bg-sage/20 dark:bg-sage/10 hover:bg-sage/30 dark:hover:bg-sage/20 transition-colors relative z-10"
                >
                  <UserIcon className="w-4 h-4 text-forest dark:text-text-dark-primary" />
                  <span className="hidden sm:block text-sm font-semibold text-forest dark:text-text-dark-primary max-w-[80px] truncate">
                    {user.fullName || user.name}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-forest dark:text-text-dark-primary transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>
                
                {showUserMenu && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 pointer-events-auto"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 top-full mt-2 w-48 bg-background-card dark:bg-background-dark-card rounded-2xl shadow-soft-lg border border-sage/20 dark:border-sage/10 py-2 z-50 pointer-events-auto">
                      <Link
                        to="/dashboard"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors text-forest dark:text-text-dark-primary"
                      >
                        <UserIcon className="w-4 h-4" />
                        <span className="text-sm">Dashboard</span>
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors text-forest dark:text-text-dark-primary"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span className="text-sm">My Orders</span>
                      </Link>
                      <div className="h-px bg-sage/20 dark:bg-sage/10 my-2" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors text-red-500"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                onClick={() => navigate(isLoginPage ? '/register' : (isRegisterPage ? '/login' : '/login'))}
                className="btn-primary text-xs md:text-sm py-2 px-3 md:px-6"
              >
                {isLoginPage ? 'Register' : (isRegisterPage ? 'Login' : 'Login')}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
