import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, TrendingUp, Package, Zap } from 'lucide-react';
import Countdown from '../components/Countdown';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

const FlashSale = () => {
  const flashSaleEnd = new Date(Date.now() + 6 * 60 * 60 * 1000); // 6 hours from now
  
  // Get flash sale products (products with discount >= 15%)
  const flashSaleProducts = productsData
    .filter(p => p.discount >= 15)
    .slice(0, 12);

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full mb-4">
            <Zap className="w-4 h-4 text-gold" />
            <span className="text-sm font-semibold text-gold-dark dark:text-gold">Limited Time Offer</span>
          </div>
          
          <h1 className="section-title mb-4">
            Flash Sale
          </h1>
          <p className="section-subtitle mb-8">
            Premium natural products at unbeatable prices. Hurry, limited stock available!
          </p>
          
          <Countdown targetDate={flashSaleEnd} />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { label: 'Products', value: flashSaleProducts.length, icon: Package },
            { label: 'Max Discount', value: 'Up to 30%', icon: TrendingUp },
            { label: 'Time Left', value: '6 Hours', icon: Clock },
            { label: 'Deals Today', value: '12+', icon: Zap }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6 text-center hover:scale-105 transition-transform duration-300"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-emerald" />
              <div className="text-2xl font-bold text-forest dark:text-text-dark-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-muted dark:text-text-dark-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Premium Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {flashSaleProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/shop"
            className="btn-primary inline-flex items-center gap-2"
          >
            <span>View All Deals</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 card-premium p-8 text-center bg-gradient-to-br from-forest/5 to-emerald/5 dark:from-forest/10 dark:to-emerald/10"
        >
          <h2 className="text-3xl font-bold text-forest dark:text-text-dark-primary mb-2">
            Don't Miss Out!
          </h2>
          <p className="text-lg text-text-muted dark:text-text-dark-muted">
            New flash sales every day. Subscribe to get notified.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default FlashSale;
