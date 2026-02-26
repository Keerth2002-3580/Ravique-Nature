import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Trash2, Plus, Minus, ShoppingBag, Truck, Shield, RotateCcw, Tag, Lock, Zap, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuthGuard } from '../hooks/useAuthGuard';
import { formatPrice } from '../utils/currency';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const { isAuthenticated } = useAuthGuard();
  const [promoCode, setPromoCode] = useState('');
  const [savedForLater, setSavedForLater] = useState([]);

  const FREE_SHIPPING_THRESHOLD = 10000;
  const SHIPPING_FEE = 500;
  const TAX_RATE = 0; // 0% tax for now

  const subtotal = getCartTotal();
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shippingFee + tax;

  // Get recommended products
  const recommendedProducts = productsData.slice(0, 4);

  const handleRemove = (item) => {
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
  };

  const handleSaveForLater = (item) => {
    setSavedForLater([...savedForLater, item]);
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
  };

  const handleProceedToCheckout = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      navigate('/login', { state: { from: '/checkout', message: 'Please login to proceed to checkout' } });
    }
  };

  const getDeliveryEstimate = () => {
    return '2-4 business days';
  };

  const getStockStatus = (stock) => {
    if (!stock || stock === 0) return { text: 'Out of stock', color: 'text-red-500' };
    if (stock < 10) return { text: 'Low stock', color: 'text-gold-dark dark:text-gold' };
    return { text: 'In stock', color: 'text-emerald' };
  };

  const getProductDetails = (itemId) => {
    return productsData.find(p => p.id === itemId) || null;
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background dark:bg-background-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Empty State */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
              <ShoppingCart className="w-16 h-16 text-text-muted" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-forest dark:text-text-dark-primary">
              Your cart is empty
            </h1>
            <p className="text-lg text-text-muted dark:text-text-dark-muted mb-8">
              Start exploring premium nature essentials
            </p>
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Shop Now</span>
            </Link>
          </motion.div>

          {/* Recommended Products */}
          <div>
            <h2 className="section-title mb-8 text-center">Recommended for You</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title mb-2">Shopping Cart</h1>
          <p className="text-text-muted dark:text-text-dark-muted">
            {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => {
              const productDetails = getProductDetails(item.id);
              const stockStatus = getStockStatus(productDetails?.stock);
              const itemPrice = item.price || productDetails?.price || 0;
              const itemDiscount = item.discount || productDetails?.discount || 0;
              const discountedPrice = itemPrice * (1 - itemDiscount / 100);
              const lineTotal = discountedPrice * item.quantity;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card-premium p-6 relative"
                >
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <Link to={`/product/${item.id}`} className="flex-shrink-0">
                      <div className="w-32 h-32 rounded-2xl overflow-hidden bg-sage/10 dark:bg-sage/5">
                        <img
                          src={item.image || productDetails?.image}
                          alt={item.title || item.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1 min-w-0 pr-4">
                          <Link to={`/product/${item.id}`}>
                            <h3 className="font-bold text-lg text-forest dark:text-text-dark-primary mb-1 hover:text-emerald dark:hover:text-emerald-light transition-colors line-clamp-2">
                              {item.title || item.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-text-muted dark:text-text-dark-muted uppercase tracking-wider mb-2">
                            {item.category || productDetails?.category}
                          </p>
                        </div>

                        {/* Discount Badge */}
                        {itemDiscount > 0 && (
                          <div className="px-3 py-1 bg-gold/10 rounded-full">
                            <span className="text-xs font-bold text-gold-dark dark:text-gold">
                              {itemDiscount}% OFF
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Additional Details */}
                      <div className="space-y-1.5 mb-4 text-sm">
                        <div className="flex items-center gap-2 text-text-muted dark:text-text-dark-muted">
                          <span className="font-medium">Variant:</span>
                          <span>
                            {item.selectedSize || item.selectedColor 
                              ? `${item.selectedSize || ''} ${item.selectedColor || ''}`.trim()
                              : 'Standard'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-text-muted dark:text-text-dark-muted font-medium">Availability:</span>
                          <span className={`font-semibold ${stockStatus.color}`}>
                            {stockStatus.text}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-text-muted dark:text-text-dark-muted">
                          <Truck className="w-4 h-4" />
                          <span>Delivery: {getDeliveryEstimate()}</span>
                        </div>

                        <div className="flex items-center gap-2 text-text-muted dark:text-text-dark-muted">
                          <Tag className="w-4 h-4" />
                          <span>
                            {subtotal >= FREE_SHIPPING_THRESHOLD 
                              ? 'Free shipping applied' 
                              : `Free shipping over ${formatPrice(FREE_SHIPPING_THRESHOLD)}`}
                          </span>
                        </div>
                      </div>

                      {/* Price Breakdown */}
                      <div className="mb-4 p-3 bg-sage/10 dark:bg-sage/5 rounded-2xl">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-text-muted dark:text-text-dark-muted">Unit price:</span>
                          <div className="flex items-center gap-2">
                            {itemDiscount > 0 && (
                              <span className="text-text-muted dark:text-text-dark-muted line-through">
                                {formatPrice(itemPrice)}
                              </span>
                            )}
                            <span className="font-semibold text-forest dark:text-text-dark-primary">
                              {formatPrice(discountedPrice)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-text-muted dark:text-text-dark-muted">Quantity:</span>
                          <span className="font-semibold text-forest dark:text-text-dark-primary">
                            x{item.quantity}
                          </span>
                        </div>
                        <div className="h-px bg-sage/20 dark:bg-sage/10 my-2" />
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-forest dark:text-text-dark-primary">Line total:</span>
                          <span className="font-bold text-lg text-emerald">
                            {formatPrice(lineTotal)}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Controls & Actions */}
                      <div className="relative z-10 flex items-center justify-between gap-4">
                        {/* Quantity Selector */}
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-sage/10 dark:bg-sage/5 rounded-full border border-sage/30 dark:border-sage/20">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              updateQuantity(item.id, Math.max(1, item.quantity - 1), item.selectedSize, item.selectedColor);
                            }}
                            disabled={item.quantity <= 1}
                            className="relative z-10 pointer-events-auto w-8 h-8 rounded-full bg-background-card dark:bg-background-dark-card hover:bg-sage/20 dark:hover:bg-sage/10 transition-colors flex items-center justify-center shadow-soft disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-forest dark:text-text-dark-primary" strokeWidth={2.5} />
                          </button>
                          <span className="text-lg font-bold text-forest dark:text-text-dark-primary min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              updateQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor);
                            }}
                            disabled={productDetails && item.quantity >= productDetails.stock}
                            className="relative z-10 pointer-events-auto w-8 h-8 rounded-full bg-background-card dark:bg-background-dark-card hover:bg-sage/20 dark:hover:bg-sage/10 transition-colors flex items-center justify-center shadow-soft disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-forest dark:text-text-dark-primary" strokeWidth={2.5} />
                          </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleSaveForLater(item);
                            }}
                            className="relative z-10 pointer-events-auto px-4 py-2 rounded-full text-sm font-medium text-forest dark:text-text-dark-primary hover:bg-sage/10 dark:hover:bg-sage/5 transition-colors flex items-center gap-2 cursor-pointer"
                          >
                            <Heart className="w-4 h-4" />
                            <span className="hidden sm:inline">Save</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRemove(item);
                            }}
                            className="relative z-10 pointer-events-auto px-4 py-2 rounded-full text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors flex items-center gap-2 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-premium p-6 sticky top-24 space-y-6">
              <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary">Order Summary</h2>

              {/* Promo Code */}
              <div>
                <label className="block text-sm font-medium text-forest dark:text-text-dark-primary mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2 rounded-full border border-sage/30 dark:border-sage/20 bg-background-card dark:bg-background-dark-card text-forest dark:text-text-dark-primary placeholder:text-text-muted dark:placeholder:text-text-dark-muted focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all text-sm"
                  />
                  <button className="px-6 py-2 rounded-full bg-sage/20 dark:bg-sage/10 text-forest dark:text-text-dark-primary font-semibold hover:bg-sage/30 dark:hover:bg-sage/20 transition-colors text-sm">
                    Apply
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3">
                <div className="flex justify-between text-text-muted dark:text-text-dark-muted">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                
                <div className="flex justify-between text-text-muted dark:text-text-dark-muted">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {shippingFee === 0 ? (
                      <span className="text-emerald">Free</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>

                {shippingFee > 0 && (
                  <div className="text-xs text-text-muted dark:text-text-dark-muted">
                    Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping
                  </div>
                )}

                {tax > 0 && (
                  <div className="flex justify-between text-text-muted dark:text-text-dark-muted">
                    <span>Estimated Tax</span>
                    <span className="font-semibold">{formatPrice(tax)}</span>
                  </div>
                )}

                <div className="h-px bg-sage/20 dark:bg-sage/10" />

                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-forest dark:text-text-dark-primary">Total</span>
                  <span className="text-2xl font-bold text-emerald">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  to="/checkout"
                  onClick={handleProceedToCheckout}
                  className="btn-primary w-full text-center block"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  className="btn-secondary w-full text-center block"
                >
                  Continue Shopping
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 border-t border-sage/20 dark:border-sage/10">
                <div className="flex items-center justify-center gap-2 text-xs text-text-muted dark:text-text-dark-muted mb-4">
                  <Lock className="w-4 h-4 text-emerald" />
                  <span>Secure checkout • Fast delivery</span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-emerald" strokeWidth={2} />
                    </div>
                    <p className="text-xs font-medium text-forest dark:text-text-dark-primary">
                      Secure Payments
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-emerald" strokeWidth={2} />
                    </div>
                    <p className="text-xs font-medium text-forest dark:text-text-dark-primary">
                      Fast Delivery
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
                      <RotateCcw className="w-5 h-5 text-emerald" strokeWidth={2} />
                    </div>
                    <p className="text-xs font-medium text-forest dark:text-text-dark-primary">
                      Easy Returns
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Saved for Later Section */}
        {savedForLater.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6 text-forest dark:text-text-dark-primary">
              Saved for Later ({savedForLater.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedForLater.map((item) => {
                const product = getProductDetails(item.id);
                return product ? <ProductCard key={item.id} product={product} /> : null;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
