import { Link } from 'react-router-dom'
import { Leaf, Mail, Truck, Shield, RotateCcw, Banknote } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-forest dark:bg-background-dark-card text-sage-light dark:text-text-dark-muted mt-20 border-t border-sage/10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald to-emerald-light rounded-2xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-white">
                <span className="font-extrabold">Ravique</span> <span className="font-normal">Nature</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Your trusted source for premium natural, organic, and eco-friendly products in Sri Lanka.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="hover:text-emerald-light transition-colors">Shop</Link></li>
              <li><Link to="/flash-sale" className="hover:text-emerald-light transition-colors">Flash Sale</Link></li>
              <li><Link to="/orders" className="hover:text-emerald-light transition-colors">Track Order</Link></li>
              <li><Link to="/wishlist" className="hover:text-emerald-light transition-colors">Wishlist</Link></li>
              <li><Link to="/dashboard" className="hover:text-emerald-light transition-colors">My Account</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-light transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-emerald-light transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-emerald-light transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-emerald-light transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-emerald-light transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe for exclusive deals and updates</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-2xl bg-background-card dark:bg-background-dark text-forest dark:text-text-dark-primary focus:outline-none focus:ring-2 focus:ring-emerald"
              />
              <button className="px-4 py-2 bg-emerald hover:bg-emerald-dark rounded-r-2xl transition-colors">
                <Mail className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-sage/20 mt-8 pt-8">
          <div className="flex flex-wrap justify-center items-center gap-6 mb-6 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-light" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-light" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-emerald-light" />
              <span>Easy Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <Banknote className="w-4 h-4 text-emerald-light" />
              <span>COD Available</span>
            </div>
          </div>
          
          <p className="text-center text-sm">
            &copy; 2026 Ravique Nature. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
