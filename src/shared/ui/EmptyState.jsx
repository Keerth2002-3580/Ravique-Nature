import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const EmptyState = ({ 
  icon = "🔍", 
  title = "No products found", 
  description = "Try adjusting your filters or search terms",
  actionLabel = "Clear Filters",
  onAction
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <div className="text-8xl mb-6">{icon}</div>
      <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-8 text-center max-w-md">
        {description}
      </p>
      {onAction && (
        <button
          onClick={onAction}
          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}

export default EmptyState
