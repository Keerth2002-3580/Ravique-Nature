import { motion } from 'framer-motion'
import Checkbox from '../../shared/ui/Checkbox'
import PriceRangeSlider from '../../shared/ui/PriceRangeSlider'

const ProductFilters = ({ filters, onFilterChange, categories, priceRange }) => {
  const ratings = [5, 4, 3, 2, 1]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      {/* Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-lg mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <Checkbox
              key={category}
              label={category}
              checked={filters.categories.includes(category)}
              onChange={() => {
                const newCategories = filters.categories.includes(category)
                  ? filters.categories.filter(c => c !== category)
                  : [...filters.categories, category]
                onFilterChange({ ...filters, categories: newCategories })
              }}
            />
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-lg mb-4">Price Range</h3>
        <PriceRangeSlider
          min={priceRange.min}
          max={priceRange.max}
          value={filters.priceRange}
          onChange={(value) => onFilterChange({ ...filters, priceRange: value })}
        />
      </div>

      {/* Rating */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-lg mb-4">Rating</h3>
        <div className="space-y-3">
          {ratings.map((rating) => (
            <Checkbox
              key={rating}
              label={
                <div className="flex items-center gap-1">
                  {Array(rating).fill(0).map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                  <span className="ml-1">& up</span>
                </div>
              }
              checked={filters.minRating === rating}
              onChange={() => {
                onFilterChange({ 
                  ...filters, 
                  minRating: filters.minRating === rating ? 0 : rating 
                })
              }}
            />
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-lg mb-4">Availability</h3>
        <Checkbox
          label="In Stock Only"
          checked={filters.inStock}
          onChange={() => onFilterChange({ ...filters, inStock: !filters.inStock })}
        />
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onFilterChange({
          categories: [],
          priceRange: [priceRange.min, priceRange.max],
          minRating: 0,
          inStock: false
        })}
        className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      >
        Clear All Filters
      </button>
    </motion.div>
  )
}

export default ProductFilters
