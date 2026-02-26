import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, CreditCard, Truck, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import useWalletStore from '../store/useWalletStore';
import { validatePhone, validatePostalCode } from '../utils/validation';
import { formatPrice } from '../utils/currency';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useUser();
  const { walletBalance, deductFromWallet } = useWalletStore();

  // Auth guard - redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout', message: 'Please login to proceed to checkout' } });
    }
  }, [user, navigate]);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVV: '',
    bankReference: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [useWallet, setUseWallet] = useState(false);

  const total = getCartTotal();
  const walletDeduction = useWallet ? Math.min(walletBalance, total) : 0;
  const finalTotal = total - walletDeduction;

  const validateForm = () => {
    const newErrors = {};

    // Shipping validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Invalid phone (use 07XXXXXXXX or +947XXXXXXXX)';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Postal code is required';
    } else if (!validatePostalCode(formData.postalCode)) {
      newErrors.postalCode = 'Invalid postal code (5 digits required)';
    }

    // Payment method validation
    if (!formData.paymentMethod) {
      newErrors.paymentMethod = 'Please select a payment method';
    }

    // Card validation
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Invalid card number (16 digits)';
      }

      if (!formData.cardName.trim()) {
        newErrors.cardName = 'Cardholder name is required';
      }

      if (!formData.cardExpiry.trim()) {
        newErrors.cardExpiry = 'Expiry date is required';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.cardExpiry)) {
        newErrors.cardExpiry = 'Invalid format (MM/YY)';
      }

      if (!formData.cardCVV.trim()) {
        newErrors.cardCVV = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(formData.cardCVV)) {
        newErrors.cardCVV = 'Invalid CVV (3-4 digits)';
      }
    }

    // Bank transfer validation
    if (formData.paymentMethod === 'bank') {
      if (!formData.bankReference.trim()) {
        newErrors.bankReference = 'Bank reference/receipt is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate processing delay
    setTimeout(() => {
      try {
        // Apply wallet deduction if enabled
        if (useWallet && walletDeduction > 0) {
          deductFromWallet(walletDeduction);
        }

        // Create order object
        const orderId = 'ORD' + Date.now();
        const orderDate = new Date().toISOString();
        
        const orderData = {
          orderId,
          orderDate,
          items: cart.map(item => ({
            id: item.id,
            title: item.title || item.name,
            name: item.name || item.title,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
            discount: item.discount || 0
          })),
          total: finalTotal,
          subtotal: total,
          walletDeduction,
          shippingInfo: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            postalCode: formData.postalCode
          },
          paymentMethod: formData.paymentMethod,
          status: 'pending'
        };

        // Save to localStorage
        const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        existingOrders.unshift(orderData);
        localStorage.setItem('orders', JSON.stringify(existingOrders));

        // Clear cart
        clearCart();

        // Navigate to success page
        navigate('/order-success', { state: orderData });
      } catch (error) {
        console.error('Order placement error:', error);
        setErrors({ submit: 'Failed to place order. Please try again.' });
        setIsSubmitting(false);
      }
    }, 1000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background dark:bg-background-dark flex items-center justify-center py-16 px-4">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
            <ShoppingCart className="w-16 h-16 text-text-muted" strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-forest dark:text-text-dark-primary">
            Your cart is empty
          </h2>
          <p className="text-text-muted dark:text-text-dark-muted mb-8">
            Add items to your cart before checking out
          </p>
          <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <span>Start Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title mb-2">Checkout</h1>
          <p className="text-text-muted dark:text-text-dark-muted">
            Complete your order
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shipping Information */}
              <div className="card-premium p-6">
                <h2 className="text-xl font-bold mb-6 text-forest dark:text-text-dark-primary flex items-center gap-2">
                  <Truck className="w-6 h-6 text-emerald" />
                  Shipping Information
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`input-field ${errors.fullName ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`input-field ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="07XXXXXXXX"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`input-field ${errors.city ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Colombo"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.city}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                      className={`input-field ${errors.address ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Street address, apartment, suite, etc."
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.address}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                      Postal Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className={`input-field ${errors.postalCode ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="10100"
                      maxLength="5"
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.postalCode}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card-premium p-6">
                <h2 className="text-xl font-bold mb-6 text-forest dark:text-text-dark-primary flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-emerald" />
                  Payment Method
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors border-sage/30 dark:border-sage/20 has-[:checked]:border-emerald has-[:checked]:bg-emerald/5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange}
                      className="w-5 h-5 text-emerald focus:ring-emerald"
                    />
                    <span className="text-2xl">💵</span>
                    <div className="flex-1">
                      <span className="font-semibold text-forest dark:text-text-dark-primary">Cash on Delivery</span>
                      <p className="text-xs text-text-muted dark:text-text-dark-muted">Pay when you receive</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors border-sage/30 dark:border-sage/20 has-[:checked]:border-emerald has-[:checked]:bg-emerald/5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange}
                      className="w-5 h-5 text-emerald focus:ring-emerald"
                    />
                    <span className="text-2xl">💳</span>
                    <div className="flex-1">
                      <span className="font-semibold text-forest dark:text-text-dark-primary">Credit/Debit Card</span>
                      <p className="text-xs text-text-muted dark:text-text-dark-muted">Visa, Mastercard, Amex</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors border-sage/30 dark:border-sage/20 has-[:checked]:border-emerald has-[:checked]:bg-emerald/5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={formData.paymentMethod === 'bank'}
                      onChange={handleChange}
                      className="w-5 h-5 text-emerald focus:ring-emerald"
                    />
                    <span className="text-2xl">🏦</span>
                    <div className="flex-1">
                      <span className="font-semibold text-forest dark:text-text-dark-primary">Bank Transfer</span>
                      <p className="text-xs text-text-muted dark:text-text-dark-muted">Direct bank payment</p>
                    </div>
                  </label>
                </div>

                {/* Card Payment Fields */}
                {formData.paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 pt-6 border-t border-sage/20 dark:border-sage/10 space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                        Card Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className={`input-field ${errors.cardNumber ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                      />
                      {errors.cardNumber && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                        Cardholder Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        className={`input-field ${errors.cardName ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="Name on card"
                      />
                      {errors.cardName && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.cardName}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                          Expiry Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          className={`input-field ${errors.cardExpiry ? 'border-red-500 focus:ring-red-500' : ''}`}
                          placeholder="MM/YY"
                          maxLength="5"
                        />
                        {errors.cardExpiry && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.cardExpiry}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                          CVV <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="cardCVV"
                          value={formData.cardCVV}
                          onChange={handleChange}
                          className={`input-field ${errors.cardCVV ? 'border-red-500 focus:ring-red-500' : ''}`}
                          placeholder="123"
                          maxLength="4"
                        />
                        {errors.cardCVV && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.cardCVV}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Bank Transfer Fields */}
                {formData.paymentMethod === 'bank' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 pt-6 border-t border-sage/20 dark:border-sage/10 space-y-4"
                  >
                    <div className="p-4 bg-sage/10 dark:bg-sage/5 rounded-2xl text-sm text-text-muted dark:text-text-dark-muted">
                      <p className="font-semibold text-forest dark:text-text-dark-primary mb-2">Bank Details:</p>
                      <p>Bank: Commercial Bank of Ceylon</p>
                      <p>Account: 1234567890</p>
                      <p>Branch: Colombo</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-forest dark:text-text-dark-primary">
                        Reference/Receipt Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="bankReference"
                        value={formData.bankReference}
                        onChange={handleChange}
                        className={`input-field ${errors.bankReference ? 'border-red-500 focus:ring-red-500' : ''}`}
                        placeholder="Enter transaction reference"
                      />
                      {errors.bankReference && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.bankReference}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Wallet Option */}
                {user && walletBalance > 0 && (
                  <div className="mt-6 p-4 bg-emerald/10 dark:bg-emerald/20 rounded-2xl">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={useWallet}
                        onChange={(e) => setUseWallet(e.target.checked)}
                        className="w-5 h-5 text-emerald focus:ring-emerald rounded"
                      />
                      <span className="font-semibold text-forest dark:text-text-dark-primary">
                        Use Wallet Balance ({formatPrice(walletBalance)} available)
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-2xl">
                  <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {errors.submit}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full text-center text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-premium p-6 sticky top-24 space-y-6">
              <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary">Order Summary</h2>
              
              {/* Cart Items */}
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-3 p-3 bg-sage/10 dark:bg-sage/5 rounded-2xl">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-background-card dark:bg-background-dark-card flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title || item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-forest dark:text-text-dark-primary line-clamp-1">
                        {item.title || item.name}
                      </h4>
                      <p className="text-xs text-text-muted dark:text-text-dark-muted">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-bold text-emerald">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-sage/20 dark:border-sage/10 pt-4 space-y-3">
                <div className="flex justify-between text-text-muted dark:text-text-dark-muted">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatPrice(total)}</span>
                </div>
                {useWallet && walletDeduction > 0 && (
                  <div className="flex justify-between text-emerald">
                    <span>Wallet Deduction</span>
                    <span className="font-semibold">- {formatPrice(walletDeduction)}</span>
                  </div>
                )}
                <div className="flex justify-between text-text-muted dark:text-text-dark-muted">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald">Free</span>
                </div>
                <div className="h-px bg-sage/20 dark:border-sage/10" />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-forest dark:text-text-dark-primary">Total</span>
                  <span className="text-2xl font-bold text-emerald">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
