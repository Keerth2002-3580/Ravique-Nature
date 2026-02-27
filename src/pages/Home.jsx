import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import Countdown from '../components/Countdown'
import CountUp from '../components/CountUp'
import HeroSlider from '../components/HeroSlider'
import productsData from '../data/products.json'

const Home = () => {
  const flashSaleEnd = new Date(Date.now() + 6 * 60 * 60 * 1000)
  const categories = [...new Set(productsData.map(p => p.category))]
  
  // Get flash sale products (products with discount >= 15%)
  const flashSaleProducts = productsData
    .filter(p => p.discount >= 15)
    .slice(0, 8)
  
  const trendingProducts = productsData.slice(0, 20)
  
  // Get products per category
  const getCategoryProducts = (category) => {
    return productsData.filter(p => p.category === category).slice(0, 4)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Flash Sale Section */}
      <section className="px-4 py-16 bg-gradient-to-br from-sage/5 to-emerald/5 dark:from-sage/10 dark:to-emerald/10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div className="text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full mb-4"
              >
                <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-sm font-semibold text-gold-dark dark:text-gold">Limited Time Offer</span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="section-title mb-2"
              >
                Flash Sale
              </motion.h2>
              <p className="section-subtitle">Hurry! Limited time offers on premium products</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Countdown targetDate={flashSaleEnd} />
              <Link 
                to="/flash-sale"
                className="hidden md:inline-flex items-center gap-2 btn-primary"
              >
                <span>View All</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {flashSaleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
          
          {/* View All Button - Mobile */}
          <div className="text-center mt-12">
            <Link 
              to="/flash-sale"
              className="inline-flex items-center gap-2 btn-primary md:hidden"
            >
              <span>View All Deals</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Categories Section */}
      <section className="px-4 py-20">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Explore our curated collections
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => {
              const categoryProduct = getCategoryProducts(category)[0]
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={`/shop?category=${category}`}
                    className="group relative overflow-hidden rounded-3xl block h-80 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5"
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img 
                        src={categoryProduct?.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8'} 
                        alt={category}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>

                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-500"></div>

                    {/* Green Accent Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1F4D3A]/20 to-[#2E7D5B]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-between p-8">
                      {/* Category Name */}
                      <div className="flex-1 flex items-center justify-center">
                        <h3 className="text-4xl font-bold text-white text-center transform group-hover:scale-105 transition-transform duration-300">
                          {category}
                        </h3>
                      </div>

                      {/* See More Button */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-white font-semibold text-lg group-hover:gap-3 transition-all duration-300">
                          <span>See More</span>
                          <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </span>
                        
                        {/* Product Count Badge */}
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium border border-white/30">
                          {productsData.filter(p => p.category === category).length}+ items
                        </span>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="px-4 py-16 bg-gradient-to-b from-[#F4F7F4] to-white dark:from-background-dark dark:to-background-dark">
        <div className="w-full max-w-[1920px] mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-4 md:gap-6"
          >
            <div>
              {/* Heading with Leaf Icon */}
              <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                {/* Elegant Leaf SVG Icon */}
                <svg 
                  className="w-6 h-6 md:w-8 md:h-8 text-emerald-600 dark:text-emerald-500" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    d="M12 3c7.2 0 9 1.8 9 9 0 7.2-4.03 9-9 9-1.5 0-3-.3-4.5-.9M12 3C4.8 3 3 4.8 3 12c0 2.4.6 4.2 1.5 5.4M12 3v9m0 0l-3-3m3 3l3-3" 
                  />
                </svg>
                
                <h2 className="text-2xl md:text-4xl font-bold text-emerald-900 dark:text-text-dark-primary tracking-tight">
                  Trending Products
                </h2>
              </div>
              
              {/* Accent Line */}
              <div className="w-[60px] h-[3px] bg-emerald-600 dark:bg-emerald-500 rounded-full mb-2 md:mb-3"></div>
              
              {/* Subtitle */}
              <p className="text-sm md:text-base text-text-muted dark:text-text-dark-muted">
                Handpicked favorites loved by our customers
              </p>
            </div>
            
            {/* View All Button */}
            <Link 
              to="/shop" 
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-forest to-emerald text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span>View All</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
          
          {/* Subtle Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-sage/30 dark:via-sage/20 to-transparent mb-8 md:mb-12"></div>
          
          {/* Products Grid - Mobile First: 2 cols, Tablet: 3 cols, Desktop: 4 cols */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6"
          >
            {trendingProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
          
          {/* View All Button - Mobile */}
          <div className="text-center mt-6 md:mt-8 md:hidden">
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-forest to-emerald text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span>View All Products</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Statistics Section */}
      <section className="relative py-24 bg-gray-50 dark:bg-[#0f172a] overflow-hidden">
        {/* Subtle Radial Green Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#2E7D5B]/8 to-[#1F4D3A]/8 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
              Trusted by Thousands of<br />Smart Shoppers
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Experience premium shopping with quality, speed, and trust.
            </p>
          </motion.div>

          {/* Statistics Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white/60 dark:bg-[#1e293b]/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-gray-200/50 dark:border-gray-700/50 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
              {[
                { 
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  ),
                  number: 10000, 
                  suffix: '+', 
                  label: 'Happy Customers',
                  description: 'Across Sri Lanka',
                  duration: 2 
                },
                { 
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  ),
                  number: 500, 
                  suffix: '+', 
                  label: 'Premium Products',
                  description: 'Carefully Curated Collection',
                  duration: 1.5 
                },
                { 
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ),
                  number: 4.8, 
                  suffix: '★', 
                  label: 'Average Rating',
                  description: 'Based on Verified Reviews',
                  duration: 2, 
                  decimals: 1 
                },
                { 
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ),
                  number: 24, 
                  suffix: '/7', 
                  label: 'Customer Support',
                  description: 'Fast and Friendly Assistance',
                  duration: 1.5 
                }
              ].map((stat, index) => (
                <div key={index} className="relative">
                  {/* Vertical Divider (hidden on mobile and last item) */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-32 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
                  )}
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="text-center px-4 lg:px-6 group cursor-default"
                  >
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      {/* Icon */}
                      <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-[#1F4D3A]/10 to-[#2E7D5B]/10 text-[#2E7D5B] group-hover:from-[#1F4D3A]/20 group-hover:to-[#2E7D5B]/20 transition-all duration-300">
                        {stat.icon}
                      </div>
                      
                      {/* Animated Counter */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                        className="mb-2"
                      >
                        <CountUp
                          end={stat.number}
                          suffix={stat.suffix}
                          duration={stat.duration}
                          decimals={stat.decimals || 0}
                          className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#1F4D3A] to-[#2E7D5B] bg-clip-text text-transparent group-hover:from-[#2E7D5B] group-hover:to-[#1F4D3A] transition-all duration-300"
                        />
                      </motion.div>
                      
                      {/* Label */}
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#2E7D5B] dark:group-hover:text-[#2E7D5B] transition-colors duration-300">
                        {stat.label}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {stat.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cinematic Luxury CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.25),0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.3),0_15px_40px_rgba(0,0,0,0.2)] transition-all duration-700"
          >
            {/* Background Image - Subtle Mood Texture */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=80" 
                alt="Luxury Interior"
                className="w-full h-full object-cover opacity-[0.25]"
                style={{ 
                  filter: 'blur(18px) brightness(0.7)',
                }}
              />
            </div>

            {/* Dark Green/Black Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/45 via-[#0a2a1f]/50 to-black/45"></div>

            {/* Additional Dark Green Layer */}
            <div className="absolute inset-0 bg-[#0f3d2e]/75"></div>

            {/* Vignette Effect - Darker Edges */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(0,0,0,0.3) 100%)'
              }}
            ></div>

            {/* Subtle Shimmer Animation */}
            <div className="absolute inset-0 rounded-[40px] pointer-events-none overflow-hidden opacity-0 hover:opacity-100 transition-opacity duration-1000">
              <div 
                className="absolute inset-0 opacity-15"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
                  animation: 'shimmer 8s ease-in-out infinite'
                }}
              ></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto px-8 py-14 md:py-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-5xl md:text-6xl font-bold mb-5 leading-[1.15] tracking-tight"
                style={{ 
                  color: '#ffffff',
                  textShadow: '0 2px 8px rgba(0,0,0,0.3), 0 4px 16px rgba(0,0,0,0.15)'
                }}
              >
                Ready to Start Shopping?
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-xl md:text-2xl mb-10 leading-relaxed font-light"
                style={{ 
                  color: 'rgba(255, 255, 255, 0.85)',
                  textShadow: '0 2px 10px rgba(0,0,0,0.25)'
                }}
              >
                Discover amazing products at unbeatable prices. Shop now and save big!
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex gap-4 justify-center flex-wrap mb-10"
              >
                {/* Primary Button */}
                <Link
                  to="/shop"
                  className="group px-10 py-4 bg-white text-[#0f3d2e] rounded-[18px] font-semibold text-lg transition-all duration-400 shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_36px_rgba(255,255,255,0.25)] hover:scale-105 flex items-center gap-2.5"
                >
                  <span>Shop Now</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                
                {/* Secondary Button */}
                <Link
                  to="/rewards"
                  className="group px-10 py-4 bg-transparent text-white border-2 border-white/70 rounded-[18px] font-semibold text-lg hover:bg-white/10 hover:border-white transition-all duration-400 hover:scale-105"
                >
                  View Rewards
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex items-center justify-center gap-6 md:gap-8 text-sm flex-wrap"
                style={{ color: 'rgba(255, 255, 255, 0.85)' }}
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Free Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Secure Payment</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Easy Returns</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
