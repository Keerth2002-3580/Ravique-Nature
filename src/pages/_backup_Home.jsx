import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import Countdown from '../components/Countdown'
import HeroSlider from '../components/HeroSlider'
import productsData from '../data/products.json'

const Home = () => {
  const flashSaleEnd = new Date(Date.now() + 6 * 60 * 60 * 1000)
  const categories = [...new Set(productsData.map(p => p.category))]
  const flashSaleProducts = productsData.filter(p => p.badge === 'HOT').slice(0, 10)
  const trendingProducts = productsData.slice(0, 20)
  
  // Get products per category
  const getCategoryProducts = (category) => {
    return productsData.filter(p => p.category === category).slice(0, 4)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Flash Sale */}
      <section className="px-4 py-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex justify-between items-center mb-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
            >
              ⚡ Flash Sale
            </motion.h2>
            <p className="text-gray-600 dark:text-gray-400">Hurry! Limited time offers</p>
          </div>
          <Countdown targetDate={flashSaleEnd} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {flashSaleProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 py-12">
        <div className="max-w-[1920px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
        >
          Shop by Category
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/shop?category=${category}`}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 hover:shadow-2xl transition-all duration-300 block"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 p-4">
                  <h3 className="font-bold text-lg mb-3 text-center">{category}</h3>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {getCategoryProducts(category).map((product, idx) => (
                      <div 
                        key={idx}
                        className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700"
                      >
                        <img 
                          src={product.image} 
                          alt={product.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-center pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-sm text-green-600 dark:text-green-400 font-semibold group-hover:text-green-700 dark:group-hover:text-green-300 transition-colors">
                      See more →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="px-4 py-12">
        <div className="max-w-[1920px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            🔥 Trending Products
          </motion.h2>
          <Link 
            to="/shop" 
            className="hidden md:block px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {trendingProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <div className="text-center mt-8 md:hidden">
          <Link to="/shop" className="btn-primary">
            View All Products
          </Link>
        </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gradient-to-br from-gray-50 to-green-50 dark:from-gray-800 dark:to-gray-900 py-16">
        <div className="max-w-[1920px] mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
          >
            Why Shop With Us
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders above ₹999' },
              { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions' },
              { icon: '↩️', title: 'Easy Returns', desc: '7 days return policy' },
              { icon: '💰', title: 'COD Available', desc: 'Cash on delivery option' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center card p-8 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 py-12">
        <div className="max-w-[1920px] mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 p-12 text-white"
        >
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-5xl font-bold mb-4">Ready to Start Shopping?</h2>
            <p className="text-xl mb-8 text-green-100">
              Discover amazing products at unbeatable prices. Shop now and save big!
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/shop"
                className="px-8 py-4 bg-white text-green-600 rounded-xl font-bold text-lg hover:bg-green-50 transition-all duration-300 shadow-xl"
              >
                Shop Now
              </Link>
              <Link
                to="/rewards"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300"
              >
                View Rewards
              </Link>
            </div>
          </div>
        </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
