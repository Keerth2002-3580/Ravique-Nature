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
      className="card group hover:-translate-y-1 transition-all duration-300 overflow-hidden w-full"
    >
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden rounded-xl md:rounded-2xl mb-3 md:mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-2 left-2 md:top-3 md:left-3 px-2 py-1 md:px-3 md:py-1 bg-gold dark:bg-gold rounded-full shadow-soft">
              <span className="text-[10px] md:text-xs font-bold text-white dark:text-gold-dark">
                {product.discount}% OFF
              </span>
            </div>
          )}

          {/* Wishlist Heart Button */}
          <motion.button
            onClick={guardedToggleWishlist}
            className={`absolute top-2 right-2 md:top-3 md:right-3 w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center shadow-soft-md transition-all duration-300 backdrop-blur-sm ${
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
              className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${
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
      <div className="p-2 md:p-4">
        {/* Category */}
        <p className="text-[10px] md:text-xs text-text-muted dark:text-text-dark-muted mb-1 md:mb-2 uppercase tracking-wide">
          {product.category}
        </p>

        {/* Product Name - Clamped to 2 lines */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-xs md:text-lg font-semibold text-forest dark:text-text-dark-primary mb-1 md:mb-2 line-clamp-2 group-hover:text-emerald dark:group-hover:text-emerald-light transition-colors min-h-[2.5rem] md:min-h-[3.5rem]">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-0.5 md:gap-1 mb-2 md:mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 md:w-4 md:h-4 ${
                i < Math.floor(product.rating)
                  ? 'fill-gold text-gold'
                  : 'fill-none text-sage'
              }`}
              strokeWidth={1.5}
            />
          ))}
          <span className="text-[10px] md:text-xs text-text-muted dark:text-text-dark-muted ml-0.5 md:ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Price Section */}
        <div className="mb-2 md:mb-3">
          {product.discount > 0 && (
            <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
              <span className="text-[10px] md:text-sm text-text-muted dark:text-text-dark-muted line-through">
                {formatPrice(product.price)}
              </span>
            </div>
          )}
          <div className="text-base md:text-2xl font-bold text-forest dark:text-emerald">
            {formatPrice(product.discount > 0 ? discountedPrice : product.price)}
          </div>
        </div>

        {/* Limited Stock Progress Bar */}
        {isLowStock && (
          <div className="mb-2 md:mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] md:text-xs font-medium text-text-muted dark:text-text-dark-muted">
                Limited Stock
              </span>
              <span className="text-[10px] md:text-xs font-semibold text-emerald">
                {product.stock} left
              </span>
            </div>
            <div className="w-full h-1 md:h-1.5 bg-sage/20 dark:bg-sage/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald to-emerald-light rounded-full transition-all duration-500"
                style={{ width: `${Math.min(stockPercentage, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Add to Cart Button - Full Width */}
        <button 
          onClick={guardedAddToCart}
          className="w-full flex items-center justify-center gap-1 md:gap-2 text-xs md:text-sm px-3 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl font-semibold text-white bg-gradient-to-r from-forest to-emerald hover:from-forest-dark hover:to-emerald-light shadow-soft-md hover:shadow-soft-lg transition-all duration-300 hover:scale-105"
        >
          <ShoppingCart className="w-3 h-3 md:w-4 md:h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
