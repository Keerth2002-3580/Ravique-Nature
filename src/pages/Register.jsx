import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Phone, CheckCircle2, AlertCircle, Leaf, ShoppingBag, Zap, Gift } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useUser();
  const prefersReducedMotion = useReducedMotion();
  
  const { pathname } = location;
  const isLoginPage = pathname === '/login';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const getPasswordStrength = (password) => {
    if (!password) return { strength: '', color: '', text: '' };
    
    const hasNumber = /\d/.test(password);
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const length = password.length;

    if (length < 6) {
      return { strength: 'weak', color: 'text-red-500', bgColor: 'bg-red-500', text: 'Weak' };
    } else if (length >= 6 && length < 10 && (hasNumber || hasLetter)) {
      return { strength: 'medium', color: 'text-gold-dark', bgColor: 'bg-gold', text: 'Medium' };
    } else if (length >= 10 && hasNumber && hasLetter && hasSpecial) {
      return { strength: 'strong', color: 'text-emerald', bgColor: 'bg-emerald', text: 'Strong' };
    } else if (length >= 8 && hasNumber && hasLetter) {
      return { strength: 'good', color: 'text-emerald', bgColor: 'bg-emerald', text: 'Good' };
    }
    
    return { strength: 'medium', color: 'text-gold-dark', bgColor: 'bg-gold', text: 'Medium' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Terms validation
    if (!agreeToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Call register from UserContext
      register(formData.name, formData.email, formData.password);
      
      setIsLoading(false);
      
      // Redirect to return path or home after successful registration
      const from = location.state?.from || '/';
      navigate(from, { replace: true });
    } catch (err) {
      setIsLoading(false);
      setErrors({ submit: err.message });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.08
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
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80"
            alt="Nature"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald/90 via-forest/85 to-forest/90" />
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
              Join our premium<br />nature community
            </h2>
            <p className="text-xl text-white/90 max-w-md">
              Create your account and start your journey with sustainable, premium natural products.
            </p>

            {/* Benefits */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-lg">Track orders easily</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Zap className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-lg">Fast checkout experience</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Gift className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-lg">Exclusive member offers</span>
              </div>
            </div>
          </motion.div>

          {/* Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-sm text-white/70"
          >
            Trusted by 10,000+ customers across Sri Lanka
          </motion.div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 overflow-y-auto">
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
            <p className="text-sm text-text-muted dark:text-text-dark-muted">Join our premium nature community</p>
          </motion.div>

          {/* Signup Card */}
          <div className="card-premium p-8 lg:p-10">
            {/* Header */}
            <motion.div variants={itemVariants} className="mb-8">
              <h2 className="text-3xl font-bold text-forest dark:text-text-dark-primary mb-2">
                Create Account
              </h2>
              <p className="text-text-muted dark:text-text-dark-muted">
                Start your journey with us today
              </p>
            </motion.div>

            {/* Social Signup Buttons */}
            <motion.div variants={itemVariants} className="space-y-3 mb-6">
              <button
                type="button"
                className="w-full px-4 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card hover:bg-sage/10 dark:hover:bg-sage/5 transition-all duration-300 flex items-center justify-center gap-3 text-sm font-medium text-forest dark:text-text-dark-primary"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Continue with Google</span>
              </button>
              <button
                type="button"
                className="w-full px-4 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card hover:bg-sage/10 dark:hover:bg-sage/5 transition-all duration-300 flex items-center justify-center gap-3 text-sm font-medium text-forest dark:text-text-dark-primary"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <span>Continue with Apple</span>
              </button>
            </motion.div>

            {/* Divider */}
            <motion.div variants={itemVariants} className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-sage/20 dark:border-sage/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background-card dark:bg-background-dark-card text-text-muted dark:text-text-dark-muted">
                  or sign up with email
                </span>
              </div>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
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

              {/* Submit Error Message */}
              {errors.submit && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-2xl"
                >
                  <p className="text-sm text-red-600 dark:text-red-400 text-center">
                    {errors.submit}
                  </p>
                </motion.div>
              )}

              {/* Full Name */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-forest dark:text-text-dark-primary">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${
                      errors.name ? 'border-red-300' : 'border-sage/30 dark:border-sage/20'
                    } bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.name && (
                  <div className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.name}</span>
                  </div>
                )}
              </motion.div>

              {/* Email */}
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
                    className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${
                      errors.email ? 'border-red-300' : 'border-sage/30 dark:border-sage/20'
                    } bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all`}
                    placeholder="your@email.com"
                  />
                </div>
                {errors.email ? (
                  <div className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs text-text-muted dark:text-text-dark-muted">
                    We'll never share your email with anyone else.
                  </p>
                )}
              </motion.div>

              {/* Phone (Optional) */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-forest dark:text-text-dark-primary">
                  Phone Number <span className="text-xs text-text-muted font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all"
                    placeholder="07XXXXXXXX"
                  />
                </div>
              </motion.div>

              {/* Password */}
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
                    className={`w-full pl-12 pr-12 py-3 rounded-2xl border ${
                      errors.password ? 'border-red-300' : 'border-sage/30 dark:border-sage/20'
                    } bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-forest dark:hover:text-text-dark-primary transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password ? (
                  <div className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.password}</span>
                  </div>
                ) : (
                  <>
                    <p className="mt-1.5 text-xs text-text-muted dark:text-text-dark-muted">
                      Minimum 8 characters, at least 1 number
                    </p>
                    {formData.password && (
                      <div className="mt-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-text-muted dark:text-text-dark-muted">Password strength:</span>
                          <span className={`text-xs font-semibold ${passwordStrength.color}`}>
                            {passwordStrength.text}
                          </span>
                        </div>
                        <div className="h-1.5 bg-sage/20 dark:bg-sage/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${passwordStrength.bgColor} transition-all duration-300`}
                            style={{
                              width: passwordStrength.strength === 'weak' ? '33%' : 
                                     passwordStrength.strength === 'medium' ? '66%' : '100%'
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </motion.div>

              {/* Confirm Password */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold mb-2 text-forest dark:text-text-dark-primary">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className={`w-full pl-12 pr-12 py-3 rounded-2xl border ${
                      errors.confirmPassword ? 'border-red-300' : 'border-sage/30 dark:border-sage/20'
                    } bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-forest dark:hover:text-text-dark-primary transition-colors"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.confirmPassword}</span>
                  </div>
                )}
                {formData.confirmPassword && formData.password === formData.confirmPassword && (
                  <div className="mt-1.5 flex items-center gap-1 text-xs text-emerald">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Passwords match</span>
                  </div>
                )}
              </motion.div>

              {/* Terms & Conditions */}
              <motion.div variants={itemVariants}>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => {
                      setAgreeToTerms(e.target.checked);
                      if (errors.terms) {
                        setErrors({ ...errors, terms: '' });
                      }
                    }}
                    className={`mt-0.5 w-4 h-4 rounded border-sage/30 text-forest focus:ring-emerald/50 cursor-pointer ${
                      errors.terms ? 'border-red-300' : ''
                    }`}
                  />
                  <span className="text-sm text-forest dark:text-text-dark-primary">
                    I agree to the{' '}
                    <Link to="#" className="font-medium text-emerald hover:text-emerald-dark dark:hover:text-emerald-light transition-colors">
                      Terms & Conditions
                    </Link>
                    {' '}and{' '}
                    <Link to="#" className="font-medium text-emerald hover:text-emerald-dark dark:hover:text-emerald-light transition-colors">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.terms && (
                  <div className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.terms}</span>
                  </div>
                )}
              </motion.div>

              {/* Create Account Button */}
              <motion.div variants={itemVariants} className="pt-2">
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
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <span>Create Account</span>
                  )}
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
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
