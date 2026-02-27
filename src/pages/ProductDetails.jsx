import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Star, Heart, Minus, Plus, ShoppingCart, Truck, Shield, RotateCcw, ChevronDown, ChevronUp, Package } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuthGuard } from '../hooks/useAuthGuard'
import { formatPrice } from '../utils/currency'
import { toast } from '../hooks/useToast'
import ProductCard from '../components/ProductCard'
import productsData from '../data/products.json'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const { requireAuth } = useAuthGuard()
  
  const product = productsData.find(p => p.id === Number(id))
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null)
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null)
  const [showDescription, setShowDescription] = useState(true)
  const [showDetails, setShowDetails] = useState(false)
  const [showReviews, setShowReviews] = useState(false)
  
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-background-dark">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
            <Package className="w-12 h-12 text-text-muted" />
          </div>
          <h1 className="text-2xl font-bold mb-4 text-forest dark:text-text-dark-primary">Product not found</h1>
          <p className="text-text-muted dark:text-text-dark-muted mb-6">The product you're looking for doesn't exist</p>
          <button onClick={() => navigate('/shop')} className="btn-primary">
            Back to Shop
          </button>
        </motion.div>
      </div>
    )
  }

  // Handle images - support both single image and image array
  // Generate multiple views from single image if needed
  const generateImageVariants = (baseImage) => {
    return [
      { url: baseImage, transform: 'scale(1)', position: 'center' }, // Default view
      { url: baseImage, transform: 'scale(1.3)', position: 'center' }, // Zoomed view
      { url: baseImage, transform: 'scale(1.2)', position: 'top' }, // Top crop
      { url: baseImage, transform: 'scale(1.2)', position: 'bottom' }, // Bottom crop
    ];
  };

  const productImages = product?.images 
    ? product.images.map(url => ({ url, transform: 'scale(1)', position: 'center' }))
    : generateImageVariants(product?.image || '');

  const images = productImages.map(img => img.url);
  const imageStyles = productImages;

  const discountedPrice = product.price * (1 - (product.discount || 0) / 100)
  const isLowStock = product.stock < 20
  const relatedProducts = productsData
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor)
    toast.success('Added to cart!')
  }

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedColor)
    navigate('/cart')
  }

  const handleWishlistToggle = () => {
    addToWishlist(product)
    toast.success(isInWishlist(product.id) ? 'Removed from wishlist' : 'Added to wishlist!')
  }

  // Wrap handlers with auth guard
  const guardedAddToCart = requireAuth(handleAddToCart, { message: 'Please login to add items to cart' })
  const guardedBuyNow = requireAuth(handleBuyNow, { message: 'Please login to purchase' })
  const guardedWishlistToggle = requireAuth(handleWishlistToggle, { message: 'Please login to save items' })

  const getDeliveryDate = () => {
    const date = new Date()
    date.setDate(date.getDate() + 3)
    return date.toLocaleDateString('en-LK', { weekday: 'long', month: 'short', day: 'numeric' })
  }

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
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  const buttonVariants = {
    hover: prefersReducedMotion ? {} : {
      scale: 1.02,
      y: -2,
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.98 }
  }

  // Generate rating distribution for reviews
  const ratingDistribution = [
    { stars: 5, percentage: 75 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 7 },
    { stars: 2, percentage: 2 },
    { stars: 1, percentage: 1 }
  ]

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 py-16"
      >
        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Image Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            {/* Main Image */}
            <div className="relative group">
              <motion.div
                className="relative aspect-square rounded-3xl overflow-hidden bg-background-card dark:bg-background-dark-card shadow-soft-lg border border-sage/10 dark:border-sage/5"
                whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-full overflow-hidden">
                  <img
                    src={images[selectedImage]}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{
                      transform: imageStyles[selectedImage]?.transform || 'scale(1)',
                      objectPosition: imageStyles[selectedImage]?.position || 'center'
                    }}
                    loading="lazy"
                  />
                </div>
                
                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-6 left-6 px-4 py-2 bg-gold dark:bg-gold rounded-full shadow-soft-md">
                    <span className="text-sm font-bold text-white dark:text-gold-dark">
                      {product.discount}% OFF
                    </span>
                  </div>
                )}

                {/* Stock Badge */}
                {isLowStock && (
                  <div className="absolute top-6 right-6 px-4 py-2 bg-emerald/90 backdrop-blur-sm rounded-full shadow-soft-md">
                    <span className="text-xs font-bold text-white">
                      Only {product.stock} left
                    </span>
                  </div>
                )}

                {/* Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(prev => prev > 0 ? prev - 1 : images.length - 1)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-background-dark-card/90 backdrop-blur-sm flex items-center justify-center shadow-soft-md hover:bg-white dark:hover:bg-background-dark-card transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <svg className="w-5 h-5 text-forest dark:text-text-dark-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setSelectedImage(prev => prev < images.length - 1 ? prev + 1 : 0)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-background-dark-card/90 backdrop-blur-sm flex items-center justify-center shadow-soft-md hover:bg-white dark:hover:bg-background-dark-card transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <svg className="w-5 h-5 text-forest dark:text-text-dark-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}

                {/* Image Counter */}
                {images.length > 1 && (
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full">
                    <span className="text-xs font-semibold text-white">
                      {selectedImage + 1} / {images.length}
                    </span>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Thumbnail Gallery - Desktop: Vertical, Mobile: Horizontal */}
            {images.length > 1 && (
              <div className="hidden md:grid md:grid-cols-4 gap-3">
                {images.map((img, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? 'border-forest dark:border-emerald shadow-soft-md ring-2 ring-forest/20 dark:ring-emerald/20'
                        : 'border-sage/20 dark:border-sage/10 hover:border-sage/40 dark:hover:border-sage/20'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${index + 1}`}
                      className="w-full h-full object-cover"
                      style={{
                        transform: imageStyles[index]?.transform || 'scale(1)',
                        objectPosition: imageStyles[index]?.position || 'center'
                      }}
                      loading="lazy"
                    />
                    {selectedImage === index && (
                      <div className="absolute inset-0 bg-forest/10 dark:bg-emerald/10" />
                    )}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Thumbnail Gallery - Mobile: Horizontal Scroll */}
            {images.length > 1 && (
              <div className="md:hidden flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {images.map((img, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? 'border-forest dark:border-emerald shadow-soft-md ring-2 ring-forest/20 dark:ring-emerald/20'
                        : 'border-sage/20 dark:border-sage/10'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${index + 1}`}
                      className="w-full h-full object-cover"
                      style={{
                        transform: imageStyles[index]?.transform || 'scale(1)',
                        objectPosition: imageStyles[index]?.position || 'center'
                      }}
                      loading="lazy"
                    />
                    {selectedImage === index && (
                      <div className="absolute inset-0 bg-forest/10 dark:bg-emerald/10" />
                    )}
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Category */}
            <div className="inline-flex items-center px-3 py-1 bg-sage/20 dark:bg-sage/10 rounded-full">
              <span className="text-xs font-semibold text-forest dark:text-emerald-light uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold text-forest dark:text-text-dark-primary leading-tight">
              {product.title}
            </h1>
            
            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-gold text-gold'
                        : 'fill-none text-sage'
                    }`}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="text-lg font-bold text-forest dark:text-text-dark-primary">
                {product.rating}
              </span>
              <span className="text-text-muted dark:text-text-dark-muted">
                ({product.reviews?.toLocaleString() || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              {product.discount > 0 && (
                <div className="text-xl text-text-muted dark:text-text-dark-muted line-through">
                  {formatPrice(product.price)}
                </div>
              )}
              <div className="text-5xl font-bold text-forest dark:text-emerald">
                {formatPrice(discountedPrice)}
              </div>
            </div>

            {/* Stock Status */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald/10 dark:bg-emerald/20 rounded-full">
              <div className="w-2 h-2 bg-emerald rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-emerald">
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Shipping & Delivery Card */}
            <div className="card p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-emerald mt-0.5" strokeWidth={2} />
                <div className="flex-1">
                  <p className="font-semibold text-forest dark:text-text-dark-primary mb-1">
                    {product.shippingFee === 0 ? 'FREE Shipping' : `Shipping: ${formatPrice(product.shippingFee)}`}
                  </p>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">
                    Delivery by <span className="font-semibold text-forest dark:text-text-dark-primary">{getDeliveryDate()}</span>
                  </p>
                </div>
              </div>
              
              <div className="h-px bg-sage/20 dark:bg-sage/10" />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm text-text-muted dark:text-text-dark-muted">
                  <Shield className="w-4 h-4 text-emerald" strokeWidth={2} />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted dark:text-text-dark-muted">
                  <RotateCcw className="w-4 h-4 text-emerald" strokeWidth={2} />
                  <span>7-Day Returns</span>
                </div>
              </div>
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <h3 className="font-bold mb-3 text-forest dark:text-text-dark-primary">Select Size:</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <motion.button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                        selectedSize === size
                          ? 'bg-forest dark:bg-emerald text-white shadow-soft-md'
                          : 'bg-sage/10 dark:bg-sage/5 text-forest dark:text-text-dark-primary border border-sage/30 dark:border-sage/20 hover:bg-sage/20 dark:hover:bg-sage/10'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="font-bold mb-3 text-forest dark:text-text-dark-primary">Select Color:</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <motion.button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                        selectedColor === color
                          ? 'bg-forest dark:bg-emerald text-white shadow-soft-md'
                          : 'bg-sage/10 dark:bg-sage/5 text-forest dark:text-text-dark-primary border border-sage/30 dark:border-sage/20 hover:bg-sage/20 dark:hover:bg-sage/10'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {color}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <h3 className="font-bold mb-3 text-forest dark:text-text-dark-primary">Quantity:</h3>
              <div className="inline-flex items-center gap-4 px-6 py-3 bg-sage/10 dark:bg-sage/5 rounded-full border border-sage/30 dark:border-sage/20">
                <motion.button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full bg-background-card dark:bg-background-dark-card hover:bg-sage/20 dark:hover:bg-sage/10 transition-colors flex items-center justify-center shadow-soft"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-5 h-5 text-forest dark:text-text-dark-primary" strokeWidth={2.5} />
                </motion.button>
                <span className="text-2xl font-bold text-forest dark:text-text-dark-primary min-w-[3rem] text-center">
                  {quantity}
                </span>
                <motion.button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 rounded-full bg-background-card dark:bg-background-dark-card hover:bg-sage/20 dark:hover:bg-sage/10 transition-colors flex items-center justify-center shadow-soft"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Increase quantity"
                >
                  <Plus className="w-5 h-5 text-forest dark:text-text-dark-primary" strokeWidth={2.5} />
                </motion.button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <motion.button
                onClick={guardedAddToCart}
                className="flex-1 btn-primary flex items-center justify-center gap-2 py-4 text-lg"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <ShoppingCart className="w-5 h-5" strokeWidth={2.5} />
                <span>Add to Cart</span>
              </motion.button>
              
              <motion.button
                onClick={guardedBuyNow}
                className="flex-1 px-8 py-4 rounded-full font-semibold text-lg text-forest dark:text-emerald bg-background-card dark:bg-background-dark-card border-2 border-forest dark:border-emerald hover:bg-forest/5 dark:hover:bg-emerald/10 transition-all duration-300"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Buy Now
              </motion.button>
              
              <motion.button
                onClick={guardedWishlistToggle}
                className={`px-6 py-4 rounded-full border-2 transition-all duration-300 ${
                  isInWishlist(product.id)
                    ? 'border-emerald bg-emerald text-white'
                    : 'border-sage/30 dark:border-sage/20 hover:border-emerald hover:bg-emerald/10'
                }`}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                aria-label="Add to wishlist"
              >
                <Heart className={`w-6 h-6 ${isInWishlist(product.id) ? 'fill-current' : ''}`} strokeWidth={2} />
              </motion.button>
            </div>

            {/* Seller Info */}
            <div className="card p-6 bg-gradient-to-br from-sage/10 to-emerald/5 dark:from-sage/5 dark:to-emerald/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted mb-1">Sold by</p>
                  <h3 className="font-bold text-lg text-forest dark:text-text-dark-primary">
                    {product.seller?.name || 'Ravique Nature'}
                  </h3>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-background-card dark:bg-background-dark-card rounded-full">
                  <Star className="w-5 h-5 fill-gold text-gold" strokeWidth={1.5} />
                  <span className="font-bold text-forest dark:text-text-dark-primary">
                    {product.seller?.rating || 4.9}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Collapsible Sections */}
        <motion.div variants={itemVariants} className="space-y-4 mb-16">
          {/* Description */}
          <div className="card-premium overflow-hidden">
            <button
              onClick={() => setShowDescription(!showDescription)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-sage/5 dark:hover:bg-sage/5 transition-colors"
            >
              <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary">Product Description</h2>
              {showDescription ? (
                <ChevronUp className="w-6 h-6 text-forest dark:text-text-dark-primary" />
              ) : (
                <ChevronDown className="w-6 h-6 text-forest dark:text-text-dark-primary" />
              )}
            </button>
            {showDescription && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-8 pb-8"
              >
                <p className="text-lg text-text-muted dark:text-text-dark-muted leading-relaxed">
                  {product.description}
                </p>
              </motion.div>
            )}
          </div>

          {/* Details */}
          <div className="card-premium overflow-hidden">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-sage/5 dark:hover:bg-sage/5 transition-colors"
            >
              <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary">Product Details</h2>
              {showDetails ? (
                <ChevronUp className="w-6 h-6 text-forest dark:text-text-dark-primary" />
              ) : (
                <ChevronDown className="w-6 h-6 text-forest dark:text-text-dark-primary" />
              )}
            </button>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-8 pb-8"
              >
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-text-muted dark:text-text-dark-muted mb-1">Category</p>
                    <p className="font-semibold text-forest dark:text-text-dark-primary">{product.category}</p>
                  </div>
                  <div>
                    <p className="text-text-muted dark:text-text-dark-muted mb-1">Stock</p>
                    <p className="font-semibold text-forest dark:text-text-dark-primary">{product.stock} units</p>
                  </div>
                  {product.sizes && product.sizes.length > 0 && (
                    <div>
                      <p className="text-text-muted dark:text-text-dark-muted mb-1">Available Sizes</p>
                      <p className="font-semibold text-forest dark:text-text-dark-primary">{product.sizes.join(', ')}</p>
                    </div>
                  )}
                  {product.colors && product.colors.length > 0 && (
                    <div>
                      <p className="text-text-muted dark:text-text-dark-muted mb-1">Available Colors</p>
                      <p className="font-semibold text-forest dark:text-text-dark-primary">{product.colors.join(', ')}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Reviews */}
          <div className="card-premium overflow-hidden">
            <button
              onClick={() => setShowReviews(!showReviews)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-sage/5 dark:hover:bg-sage/5 transition-colors"
            >
              <h2 className="text-2xl font-bold text-forest dark:text-text-dark-primary">Customer Reviews</h2>
              {showReviews ? (
                <ChevronUp className="w-6 h-6 text-forest dark:text-text-dark-primary" />
              ) : (
                <ChevronDown className="w-6 h-6 text-forest dark:text-text-dark-primary" />
              )}
            </button>
            {showReviews && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-8 pb-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Rating Summary */}
                  <div className="text-center md:text-left">
                    <div className="text-6xl font-bold text-forest dark:text-emerald mb-2">
                      {product.rating}
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(product.rating)
                              ? 'fill-gold text-gold'
                              : 'fill-none text-sage'
                          }`}
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <p className="text-text-muted dark:text-text-dark-muted">
                      Based on {product.reviews?.toLocaleString() || 0} reviews
                    </p>
                  </div>

                  {/* Rating Distribution */}
                  <div className="space-y-2">
                    {ratingDistribution.map(({ stars, percentage }) => (
                      <div key={stars} className="flex items-center gap-3">
                        <span className="text-sm font-medium text-forest dark:text-text-dark-primary w-12">
                          {stars} star
                        </span>
                        <div className="flex-1 h-2 bg-sage/20 dark:bg-sage/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-text-muted dark:text-text-dark-muted w-12 text-right">
                          {percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div variants={itemVariants}>
            <h2 className="section-title mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default ProductDetails
