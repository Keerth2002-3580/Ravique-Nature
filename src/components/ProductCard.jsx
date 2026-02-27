import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuthGuard } from '../hooks/useAuthGuard';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { requireAuth } = useAuthGuard();
  const discountedPrice = product.price * (1 - product.discount / 100);
  const stockPercentage = (product.stock / 100) * 100;
  const isLowStock = product.stock < 20;
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorited) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // Wrap handlers with auth guard
  const guardedAddToCart = (e) => {
    e.preventDefault();
    requireAuth(() => addToCart(product), { message: 'Please login to add items to cart' })();
  };

  const guardedToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    requireAuth(() => {
      if (isFavorited) {
        removeFromWishlist(product.id);
      } else {
        addToWishlist(product);
      }
    }, { message: 'Please login to save items' })();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="card group hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-gold dark:bg-gold rounded-full shadow-soft">
              <span className="text-xs font-bold text-white dark:text-gold-dark">
                {product.discount}% OFF
              </span>
            </div>
          )}

          {/* Wishlist Heart Button */}
          <motion.button
            onClick={guardedToggleWishlist}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-soft-md transition-all duration-300 backdrop-blur-sm ${
              isFavorited
                ? 'bg-emerald hover:bg-emerald-dark'
                : 'bg-white/90 dark:bg-white/8 hover:bg-sage/10 dark:hover:bg-white/12'
            }`}
            style={!isFavorited ? { backdropFilter: 'blur(6px)' } : {}}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorited
                  ? 'fill-white text-white'
                  : 'text-forest dark:text-text-dark-primary'
              }`}
              strokeWidth={2}
            />
          </motion.button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-text-muted dark:text-text-dark-muted mb-2 uppercase tracking-wide">
          {product.category}
        </p>

        {/* Product Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold text-forest dark:text-text-dark-primary mb-2 line-clamp-2 group-hover:text-emerald dark:group-hover:text-emerald-light transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? 'fill-gold text-gold'
                  : 'fill-none text-sage'
              }`}
              strokeWidth={1.5}
            />
          ))}
          <span className="text-xs text-text-muted dark:text-text-dark-muted ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Price Section */}
        <div className="mb-3">
          {product.discount > 0 && (
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm text-text-muted dark:text-text-dark-muted line-through">
                {formatPrice(product.price)}
              </span>
            </div>
          )}
          <div className="text-2xl font-bold text-forest dark:text-emerald">
            {formatPrice(product.discount > 0 ? discountedPrice : product.price)}
          </div>
        </div>

        {/* Limited Stock Progress Bar */}
        {isLowStock && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-text-muted dark:text-text-dark-muted">
                Limited Stock
              </span>
              <span className="text-xs font-semibold text-emerald">
                {product.stock} left
              </span>
            </div>
            <div className="w-full h-1.5 bg-sage/20 dark:bg-sage/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald to-emerald-light rounded-full transition-all duration-500"
                style={{ width: `${Math.min(stockPercentage, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button 
          onClick={guardedAddToCart}
          className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
