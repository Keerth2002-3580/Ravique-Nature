import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const slides = [
    {
      id: 1,
      badge: 'Premium Nature Essentials',
      headline: 'Premium Nature Essentials',
      subheadline: 'for Everyday Living',
      description: 'Indoor plants, eco home items, organic seeds, and natural skincare — curated for Sri Lanka.',
      image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=700&q=80',
      primaryBtn: 'Shop Now',
      secondaryBtn: 'Explore Categories',
      discount: '50% OFF'
    },
    {
      id: 2,
      badge: 'Premium Nature Essentials',
      headline: 'Organic Living',
      subheadline: 'Made Simple',
      description: 'Discover handpicked natural products for a healthier, sustainable lifestyle.',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700&q=80',
      primaryBtn: 'Shop Now',
      secondaryBtn: 'Explore Categories',
      discount: '30% OFF'
    },
    {
      id: 3,
      badge: 'Premium Nature Essentials',
      headline: 'Natural Skincare',
      subheadline: 'Pure & Gentle',
      description: 'Nourish your skin with organic ingredients from nature\'s finest collection.',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&q=80',
      primaryBtn: 'Shop Now',
      secondaryBtn: 'Explore Categories',
      discount: '25% OFF'
    }
  ];

  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length, prefersReducedMotion]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' }
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: { duration: 0.2 }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    },
    float: prefersReducedMotion ? {} : {
      y: [0, -8, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.3 }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    },
    pulse: prefersReducedMotion ? {} : {
      opacity: [0.9, 1, 0.9],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <div className="relative w-full min-h-[600px] md:min-h-[700px] overflow-hidden bg-background dark:bg-background-dark">
      {/* Subtle Radial Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-emerald/5 to-forest/5 dark:from-emerald/10 dark:to-forest/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-sage/10 to-emerald/5 dark:from-sage/5 dark:to-emerald/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
      </div>

      <AnimatePresence mode="wait">
        {slides.map((slide, index) => (
          index === currentSlide && (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 h-full items-center py-16 md:py-20">
                  
                  {/* Left Content */}
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6 md:space-y-8 text-center md:text-left"
                  >
                    {/* Badge */}
                    <motion.div
                      variants={badgeVariants}
                      animate={['visible', 'pulse']}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-sage/20 dark:bg-sage/10 backdrop-blur-sm rounded-full border border-sage/30 dark:border-sage/20"
                    >
                      <span className="w-2 h-2 bg-emerald rounded-full" />
                      <span className="text-sm font-semibold text-forest dark:text-emerald-light">
                        {slide.badge}
                      </span>
                    </motion.div>

                    {/* Headline with stagger */}
                    <motion.div variants={itemVariants} className="space-y-2">
                      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-forest dark:text-text-dark-primary">
                        {slide.headline}
                      </h1>
                      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-emerald dark:text-emerald-light">
                        {slide.subheadline}
                      </h2>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                      variants={itemVariants}
                      className="text-lg md:text-xl text-text-muted dark:text-text-dark-muted max-w-xl mx-auto md:mx-0"
                    >
                      {slide.description}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                      <motion.div variants={buttonVariants} whileHover="hover">
                        <Link
                          to="/shop"
                          className="btn-primary inline-block text-center px-8 py-4"
                        >
                          {slide.primaryBtn}
                        </Link>
                      </motion.div>
                      
                      <motion.div variants={buttonVariants} whileHover="hover">
                        <Link
                          to="/shop"
                          className="btn-secondary inline-block text-center px-8 py-4"
                        >
                          {slide.secondaryBtn}
                        </Link>
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Right Image */}
                  <motion.div
                    variants={imageVariants}
                    initial="hidden"
                    animate={['visible', 'float']}
                    whileHover="hover"
                    className="relative flex items-center justify-center"
                  >
                    <div className="relative w-full max-w-lg mx-auto">
                      {/* Image Container */}
                      <div className="relative rounded-3xl overflow-hidden shadow-soft-xl">
                        <img
                          src={slide.image}
                          alt={slide.headline}
                          className="w-full h-auto aspect-square object-cover"
                        />
                        
                        {/* Overlay gradient for better badge visibility */}
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-forest/10 dark:to-forest/20" />
                      </div>

                      {/* Premium Discount Badge */}
                      <motion.div
                        variants={badgeVariants}
                        animate={['visible', 'pulse']}
                        className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-br from-forest to-forest-dark shadow-soft-lg flex items-center justify-center border-4 border-background dark:border-background-dark"
                      >
                        <span className="text-white font-bold text-sm">
                          {slide.discount}
                        </span>
                      </motion.div>

                      {/* Decorative elements */}
                      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-sage/20 dark:bg-sage/10 rounded-full blur-2xl" />
                      <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald/20 dark:bg-emerald/10 rounded-full blur-2xl" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-8 h-3 bg-forest dark:bg-emerald'
                : 'w-3 h-3 bg-sage/40 dark:bg-sage/20 hover:bg-sage/60 dark:hover:bg-sage/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
