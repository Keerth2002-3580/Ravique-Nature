import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'

const Wishlist = () => {
  const { wishlist } = useWishlist()

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-background-dark">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
            <Heart className="w-12 h-12 text-text-muted" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-forest dark:text-text-dark-primary">Your wishlist is empty</h2>
          <p className="text-text-muted dark:text-text-dark-muted mb-6">Save your favorite items here</p>
          <Link to="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="section-title mb-8">
          My Wishlist ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Wishlist
