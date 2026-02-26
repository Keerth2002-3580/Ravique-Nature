import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Truck, MapPin, CreditCard, Calendar, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../utils/currency';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state;

  useEffect(() => {
    if (!orderData) {
      navigate('/shop');
    }
  }, [orderData, navigate]);

  if (!orderData) {
    return null;
  }

  const { orderId, orderDate, items, total, shippingInfo, paymentMethod } = orderData;

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-12"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald/10 dark:bg-emerald/20 flex items-center justify-center">
            <CheckCircle className="w-16 h-16 text-emerald" strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-forest dark:text-text-dark-primary">
            Order Placed Successfully!
          </h1>
          <p className="text-lg text-text-muted dark:text-text-dark-muted mb-2">
            Thank you for your purchase
          </p>
          <p className="text-sm text-text-muted dark:text-text-dark-muted">
            Order ID: <span className="font-mono font-bold text-emerald">{orderId}</span>
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-premium p-8 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-forest dark:text-text-dark-primary">
            Order Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Order Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-emerald mt-1" />
                <div>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">Order Date</p>
                  <p className="font-semibold text-forest dark:text-text-dark-primary">
                    {new Date(orderDate).toLocaleDateString('en-LK', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-emerald mt-1" />
                <div>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">Payment Method</p>
                  <p className="font-semibold text-forest dark:text-text-dark-primary">
                    {paymentMethod === 'cod' && 'Cash on Delivery'}
                    {paymentMethod === 'card' && 'Credit/Debit Card'}
                    {paymentMethod === 'bank' && 'Bank Transfer'}
                  </p>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald mt-1" />
                <div>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">Delivery Address</p>
                  <p className="font-semibold text-forest dark:text-text-dark-primary">
                    {shippingInfo.fullName}
                  </p>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">
                    {shippingInfo.address}
                  </p>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">
                    {shippingInfo.city}, {shippingInfo.postalCode}
                  </p>
                  <p className="text-sm text-text-muted dark:text-text-dark-muted">
                    {shippingInfo.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t border-sage/20 dark:border-sage/10 pt-6">
            <h3 className="font-bold text-lg mb-4 text-forest dark:text-text-dark-primary flex items-center gap-2">
              <Package className="w-5 h-5 text-emerald" />
              Items Ordered ({items.length})
            </h3>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-sage/10 dark:bg-sage/5 rounded-2xl"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-background-card dark:bg-background-dark-card flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title || item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-forest dark:text-text-dark-primary line-clamp-1">
                      {item.title || item.name}
                    </h4>
                    <p className="text-sm text-text-muted dark:text-text-dark-muted">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-sage/20 dark:border-sage/10 mt-6 pt-6">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-forest dark:text-text-dark-primary">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-emerald">
                {formatPrice(total)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card-premium p-8 mb-8"
        >
          <h3 className="text-xl font-bold mb-4 text-forest dark:text-text-dark-primary flex items-center gap-2">
            <Truck className="w-6 h-6 text-emerald" />
            What's Next?
          </h3>
          <div className="space-y-3 text-text-muted dark:text-text-dark-muted">
            <p className="flex items-start gap-2">
              <span className="text-emerald font-bold">1.</span>
              <span>We'll send you an email confirmation shortly</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-emerald font-bold">2.</span>
              <span>Your order will be processed within 24 hours</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-emerald font-bold">3.</span>
              <span>Estimated delivery: 2-4 business days</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-emerald font-bold">4.</span>
              <span>Track your order status in the Orders section</span>
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/orders"
            className="btn-primary text-center inline-flex items-center justify-center gap-2"
          >
            <Package className="w-5 h-5" />
            <span>View Orders</span>
          </Link>
          <Link
            to="/shop"
            className="btn-secondary text-center inline-flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Continue Shopping</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccess;
