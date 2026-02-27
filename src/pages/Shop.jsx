import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X, ChevronRight, Home } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { formatPrice } from '../utils/currency'
import productsData from '../data/products.json'

const Shop = () => {
  const [searchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  const searchParam = searchParams.get('search')
  
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(searchParam || '')
  const [sortBy, setSortBy] = useState('popular')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Update search query when URL param changes
  useEffect(() => {
    setSearchQuery(searchParam || '')
  }, [searchParam])
  
  const categories = [...new Set(productsData.map(p => p.category))]
  const priceRange = {
    min: Math.min(...productsData.map(p => p.price)),
    max: Math.max(...productsData.map(p => p.price))
  }
  
  const [filters, setFilters] = useState({
    categories: categoryParam ? [categoryParam] : [],
    priceRange: [priceRange.min, priceRange.max],
    minRating: 0,
    inStock: false
  })

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...productsData]

    // Search filter
    if (searchQuery) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category))
    }

    // Price filter
    result = result.filter(p => {
      const price = p.price - (p.price * p.discount / 100)
      return price >= filters.priceRange[0] && price <= filters.priceRange[1]
    })

    // Rating filter
    if (filters.minRating > 0) {
      result = result.filter(p => p.rating >= filters.minRating)
    }

    // Stock filter
    if (filters.inStock) {
      result = result.filter(p => p.stock > 0)
    }

    // Sorting
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => b.id - a.id)
        break
      case 'price-low':
        result.sort((a, b) => {
          const priceA = a.price - (a.price * a.discount / 100)
          const priceB = b.price - (b.price * b.discount / 100)
          return priceA - priceB
        })
        break
      case 'price-high':
        result.sort((a, b) => {
          const priceA = a.price - (a.price * a.discount / 100)
          const priceB = b.price - (b.price * b.discount / 100)
          return priceB - priceA
        })
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      default: // popular
        result.sort((a, b) => b.reviews - a.reviews)
    }

    return result
  }, [searchQuery, filters, sortBy])

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' }
  ]

  const handleClearFilters = () => {
    setFilters({
      categories: [],
      priceRange: [priceRange.min, priceRange.max],
      minRating: 0,
      inStock: false
    })
    setSearchQuery('')
  }

  const handleCategoryToggle = (category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }))
  }

  const activeFiltersCount = filters.categories.length + 
    (filters.minRating > 0 ? 1 : 0) + 
    (filters.inStock ? 1 : 0) +
    (filters.priceRange[0] !== priceRange.min || filters.priceRange[1] !== priceRange.max ? 1 : 0)

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark">
      {/* Premium Hero Strip */}
      <div className="relative bg-gradient-to-br from-background via-sage/5 to-emerald/5 dark:from-background-dark dark:via-sage/10 dark:to-emerald/10 border-b border-sage/20 dark:border-sage/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-text-muted dark:text-text-dark-muted mb-3">
            <Link to="/" className="hover:text-emerald transition-colors">
              <Home className="w-4 h-4" />
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-forest dark:text-text-dark-primary font-medium">Shop</span>
          </div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="section-title mb-2">Shop All Products</h1>
            <p className="section-subtitle">
              Discover curated nature essentials for sustainable living
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Sort Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-4 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plants, eco living, skincare..."
                className="w-full h-12 pl-12 pr-4 rounded-full bg-sage/10 dark:bg-sage/5 border border-sage/20 dark:border-sage/10 focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all duration-300 text-sm"
              />
            </div>

            {/* Sort */}
            <div className="md:w-64">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full h-12 px-4 rounded-full bg-sage/10 dark:bg-sage/5 border border-sage/20 dark:border-sage/10 focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald transition-all duration-300 text-sm font-medium text-forest dark:text-text-dark-primary"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="md:hidden btn-secondary flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="badge-sage">{activeFiltersCount}</span>
              )}
            </button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block">
            <div className="card p-6 sticky top-24">
              {/* Clear Filters */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-forest dark:text-text-dark-primary">Filters</h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={handleClearFilters}
                    className="text-sm text-emerald hover:text-emerald-dark transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-text-muted dark:text-text-dark-muted uppercase tracking-wide mb-3">
                  Categories
                </h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label
                      key={category}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(category)}
                        onChange={() => handleCategoryToggle(category)}
                        className="w-4 h-4 rounded border-sage/30 text-forest focus:ring-emerald/50 cursor-pointer"
                      />
                      <span className="text-sm text-forest dark:text-text-dark-primary group-hover:text-emerald transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-text-muted dark:text-text-dark-muted uppercase tracking-wide mb-3">
                  Price Range
                </h4>
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge-sage text-xs">{formatPrice(filters.priceRange[0])}</span>
                  <span className="text-text-muted">-</span>
                  <span className="badge-sage text-xs">{formatPrice(filters.priceRange[1])}</span>
                </div>
                <input
                  type="range"
                  min={priceRange.min}
                  max={priceRange.max}
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                  }))}
                  className="w-full accent-emerald"
                />
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-text-muted dark:text-text-dark-muted uppercase tracking-wide mb-3">
                  Minimum Rating
                </h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.minRating === rating}
                        onChange={() => setFilters(prev => ({ ...prev, minRating: rating }))}
                        className="w-4 h-4 text-forest focus:ring-emerald/50 cursor-pointer"
                      />
                      <span className="text-sm text-forest dark:text-text-dark-primary group-hover:text-emerald transition-colors">
                        {rating}+ Stars
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* In Stock */}
              <div>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.checked }))}
                    className="w-4 h-4 rounded border-sage/30 text-forest focus:ring-emerald/50 cursor-pointer"
                  />
                  <span className="text-sm text-forest dark:text-text-dark-primary group-hover:text-emerald transition-colors">
                    In Stock Only
                  </span>
                </label>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-text-muted dark:text-text-dark-muted">
                Showing <span className="font-semibold text-forest dark:text-text-dark-primary">{filteredProducts.length}</span> of <span className="font-semibold">{productsData.length}</span> products
              </p>
            </div>

            {/* Products */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-8">
                {Array(9).fill(0).map((_, i) => (
                  <div key={i} className="skeleton h-96 rounded-2xl" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-8 w-full"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            ) : (
              <div className="card-premium p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
                  <Search className="w-8 h-8 text-text-muted" />
                </div>
                <h3 className="text-xl font-bold text-forest dark:text-text-dark-primary mb-2">
                  No products found
                </h3>
                <p className="text-text-muted dark:text-text-dark-muted mb-6">
                  Try adjusting your filters or search terms
                </p>
                <button onClick={handleClearFilters} className="btn-secondary">
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {showMobileFilters && (
        <>
          <div 
            className="fixed inset-0 bg-forest/20 dark:bg-forest/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-80 bg-background-card dark:bg-background-dark-card shadow-soft-xl z-50 lg:hidden overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-forest dark:text-text-dark-primary">Filters</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-2 rounded-full hover:bg-sage/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Same filter content as desktop */}
              <div className="space-y-6">
                {activeFiltersCount > 0 && (
                  <button
                    onClick={handleClearFilters}
                    className="btn-outline w-full"
                  >
                    Clear All Filters
                  </button>
                )}

                {/* Categories */}
                <div>
                  <h4 className="text-xs font-semibold text-text-muted dark:text-text-dark-muted uppercase tracking-wide mb-3">
                    Categories
                  </h4>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <label key={category} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={filters.categories.includes(category)}
                          onChange={() => handleCategoryToggle(category)}
                          className="w-4 h-4 rounded border-sage/30 text-forest focus:ring-emerald/50"
                        />
                        <span className="text-sm text-forest dark:text-text-dark-primary">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="text-xs font-semibold text-text-muted dark:text-text-dark-muted uppercase tracking-wide mb-3">
                    Price Range
                  </h4>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="badge-sage text-xs">{formatPrice(filters.priceRange[0])}</span>
                    <span className="text-text-muted">-</span>
                    <span className="badge-sage text-xs">{formatPrice(filters.priceRange[1])}</span>
                  </div>
                  <input
                    type="range"
                    min={priceRange.min}
                    max={priceRange.max}
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                    }))}
                    className="w-full accent-emerald"
                  />
                </div>

                {/* Rating */}
                <div>
                  <h4 className="text-xs font-semibold text-text-muted dark:text-text-dark-muted uppercase tracking-wide mb-3">
                    Minimum Rating
                  </h4>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map(rating => (
                      <label key={rating} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="rating-mobile"
                          checked={filters.minRating === rating}
                          onChange={() => setFilters(prev => ({ ...prev, minRating: rating }))}
                          className="w-4 h-4 text-forest focus:ring-emerald/50"
                        />
                        <span className="text-sm text-forest dark:text-text-dark-primary">
                          {rating}+ Stars
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* In Stock */}
                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.inStock}
                      onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.checked }))}
                      className="w-4 h-4 rounded border-sage/30 text-forest focus:ring-emerald/50"
                    />
                    <span className="text-sm text-forest dark:text-text-dark-primary">
                      In Stock Only
                    </span>
                  </label>
                </div>
              </div>

              <button
                onClick={() => setShowMobileFilters(false)}
                className="btn-primary w-full mt-6"
              >
                Show {filteredProducts.length} Products
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Shop
