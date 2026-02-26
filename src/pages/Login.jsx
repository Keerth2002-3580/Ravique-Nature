import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Shield, Zap, Package, Leaf } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useUser();
  const prefersReducedMotion = useReducedMotion();
  
  const { pathname } = location;
  const isLoginPage = pathname === '/login';
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      // Call login from UserContext
      login(formData.email, formData.password);
      
      setIsLoading(false);
      
      // Redirect to return path or home
      const from = location.state?.from || '/';
      navigate(from, { replace: true });
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user types
    if (error) setError('');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark flex">
      {/* Left Side - Premium Nature Image (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80"
            alt="Nature"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-forest/90 via-forest/80 to-emerald/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Leaf className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  <span className="font-extrabold">Ravique</span> <span className="font-normal">Nature</span>
                </h1>
                <p className="text-sm text-white/80">Nature-first. Premium everyday.</p>
              </div>
            </div>
          </motion.div>

          {/* Center Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-5xl font-bold leading-tight">
              Welcome back to<br />sustainable living
            </h2>
            <p className="text-xl text-white/90 max-w-md">
              Access your account to continue your journey with premium natural products.
            </p>
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-6"
          >
            <div>
              <div className="text-3xl font-bold mb-1">10K+</div>
              <div className="text-sm text-white/80">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-sm text-white/80">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">4.8★</div>
              <div className="text-sm text-white/80">Rating</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          {/* Mobile Brand Header */}
          <motion.div
            variants={itemVariants}
            className="lg:hidden text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-forest to-emerald rounded-2xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h1 className="text-2xl font-bold text-forest dark:text-text-dark-primary">
                <span className="font-extrabold">Ravique</span> <span className="font-normal">Nature</span>
              </h1>
            </div>
            <p className="text-sm text-text-muted dark:text-text-dark-muted">Nature-first. Premium everyday.</p>
          </motion.div>

          {/* Login Card */}
          <div className="card-premium p-8 lg:p-10">
            {/* Header */}
            <motion.div variants={itemVariants} className="mb-8">
              <h2 className="text-3xl font-bold text-forest dark:text-text-dark-primary mb-2">
                Welcome Back
              </h2>
              <p className="text-text-muted dark:text-text-dark-muted">
                Login to access your account
              </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Auth Message */}
              {location.state?.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-emerald/10 dark:bg-emerald/20 border border-emerald/30 dark:border-emerald/40 rounded-2xl"
                >
                  <p className="text-sm text-emerald-dark dark:text-emerald-light text-center">
                    {location.state.message}
                  </p>
                </motion.div>
              )}

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-2xl"
                >
                  <p className="text-sm text-red-600 dark:text-red-400 text-center">
                    {error}
                  </p>
                </motion.div>
              )}

              {/* Email Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-forest dark:text-text-dark-primary">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <p className="mt-1.5 text-xs text-text-muted dark:text-text-dark-muted">
                  We'll never share your email with anyone else.
                </p>
              </motion.div>

              {/* Password Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-forest dark:text-text-dark-primary">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-12 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-forest dark:hover:text-text-dark-primary transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-text-muted dark:text-text-dark-muted">
                  At least 8 characters recommended
                </p>
              </motion.div>

              {/* Remember Me & Forgot Password */}
              <motion.div variants={itemVariants} className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-sage/30 text-forest focus:ring-emerald/50 cursor-pointer"
                  />
                  <span className="text-sm text-forest dark:text-text-dark-primary group-hover:text-emerald dark:group-hover:text-emerald-light transition-colors">
                    Remember me
                  </span>
                </label>
                <Link
                  to="#"
                  className="text-sm font-medium text-emerald hover:text-emerald-dark dark:hover:text-emerald-light transition-colors"
                >
                  Forgot password?
                </Link>
              </motion.div>

              {/* Login Button */}
              <motion.div variants={itemVariants}>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <span>Login</span>
                  )}
                </button>
              </motion.div>

              {/* Divider */}
              <motion.div variants={itemVariants} className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-sage/20 dark:border-sage/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-background-card dark:bg-background-dark-card text-text-muted dark:text-text-dark-muted">
                    or continue with
                  </span>
                </div>
              </motion.div>

              {/* Social Login Buttons */}
              <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="px-4 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card hover:bg-sage/10 dark:hover:bg-sage/5 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium text-forest dark:text-text-dark-primary"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  className="px-4 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card hover:bg-sage/10 dark:hover:bg-sage/5 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium text-forest dark:text-text-dark-primary"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  <span>Apple</span>
                </button>
              </motion.div>
            </form>

            {/* Auth Toggle Button */}
            <motion.div variants={itemVariants} className="mt-8">
              <button
                onClick={() => navigate(isLoginPage ? '/register' : '/login')}
                className="w-full px-6 py-3 rounded-2xl border-2 border-emerald text-emerald hover:bg-emerald hover:text-white transition-all duration-300 font-semibold"
              >
                {isLoginPage ? 'Create New Account' : 'Back to Login'}
              </button>
              <p className="text-xs text-center text-text-muted dark:text-text-dark-muted mt-3">
                {isLoginPage ? "Don't have an account? Sign up now" : 'Already have an account? Login instead'}
              </p>
            </motion.div>

            {/* Demo Info - Subtle */}
            <motion.div variants={itemVariants} className="mt-6">
              <div className="p-4 bg-sage/10 dark:bg-sage/5 rounded-2xl border border-sage/20 dark:border-sage/10">
                <p className="text-xs text-center text-text-muted dark:text-text-dark-muted">
                  Demo mode: Use any email and password to login
                </p>
              </div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-sage/20 dark:border-sage/10">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald" strokeWidth={2} />
                  </div>
                  <p className="text-xs font-medium text-forest dark:text-text-dark-primary">
                    Secure Login
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-emerald" strokeWidth={2} />
                  </div>
                  <p className="text-xs font-medium text-forest dark:text-text-dark-primary">
                    Fast Checkout
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
                    <Package className="w-5 h-5 text-emerald" strokeWidth={2} />
                  </div>
                  <p className="text-xs font-medium text-forest dark:text-text-dark-primary">
                    Order Tracking
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
