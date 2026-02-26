import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, MapPin, ShoppingBag } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { formatPrice } from '../utils/currency';

const OrderTracking = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders);
  }, []);

  const getStatusSteps = (status) => {
    const steps = [
      { key: 'pending', label: 'Order Placed', icon: Package },
      { key: 'processing', label: 'Processing', icon: Clock },
      { key: 'shipped', label: 'Shipped', icon: Truck },
      { key: 'delivered', label: 'Delivered', icon: CheckCircle }
    ];
    
    const statusOrder = ['pending', 'processing', 'shipped', 'delivered'];
    const currentIndex = statusOrder.indexOf(status);
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      active: index === currentIndex
    }));
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-background dark:bg-background-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-sage/20 dark:bg-sage/10 flex items-center justify-center">
              <Package className="w-16 h-16 text-text-muted" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-forest dark:text-text-dark-primary">
              No orders yet
            </h1>
            <p className="text-lg text-text-muted dark:text-text-dark-muted mb-8">
              Start shopping to see your orders here
            </p>
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Start Shopping</span>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title mb-2">My Orders</h1>
          <p className="text-text-muted dark:text-text-dark-muted">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
          </p>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order, index) => {
            const statusSteps = getStatusSteps(order.status);
            
            return (
              <motion.div
                key={order.orderId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card-premium p-6"
              >
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 pb-6 border-b border-sage/20 dark:border-sage/10">
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-forest dark:text-text-dark-primary">
                      Order #{order.orderId}
                    </h3>
                    <div className="space-y-1 text-sm text-text-muted dark:text-text-dark-muted">
                      <p className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Placed on {new Date(order.orderDate).toLocaleDateString('en-LK', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-text-muted dark:text-text-dark-muted mb-1">Total Amount</p>
                    <p className="font-bold text-2xl text-emerald">
                      {formatPrice(order.total)}
                    </p>
                    <div className="mt-2 inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-gold/10 text-gold-dark dark:text-gold">
                      {order.status === 'pending' && 'Order Placed'}
                      {order.status === 'processing' && 'Processing'}
                      {order.status === 'shipped' && 'Shipped'}
                      {order.status === 'delivered' && 'Delivered'}
                    </div>
                  </div>
                </div>

                {/* Progress Tracker */}
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    {statusSteps.map((step, stepIndex) => {
                      const Icon = step.icon;
                      return (
                        <div key={step.key} className="flex items-center flex-1">
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                                step.completed
                                  ? 'bg-emerald text-white'
                                  : 'bg-sage/20 dark:bg-sage/10 text-text-muted'
                              }`}
                            >
                              <Icon className="w-6 h-6" strokeWidth={2} />
                            </div>
                            <p className={`text-xs mt-2 text-center font-medium ${
                              step.completed 
                                ? 'text-forest dark:text-text-dark-primary' 
                                : 'text-text-muted dark:text-text-dark-muted'
                            }`}>
                              {step.label}
                            </p>
                          </div>
                          {stepIndex < statusSteps.length - 1 && (
                            <div className="flex-1 h-1 mx-2 rounded-full" style={{
                              background: step.completed 
                                ? 'linear-gradient(to right, #10b981, #10b981)' 
                                : '#e5e7eb'
                            }} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-6">
                  <h4 className="font-bold text-lg mb-4 text-forest dark:text-text-dark-primary">
                    Order Items
                  </h4>
                  <div className="space-y-3">
                    {order.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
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
                          <h5 className="font-semibold text-forest dark:text-text-dark-primary line-clamp-1">
                            {item.title || item.name}
                          </h5>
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

                {/* Shipping Address */}
                <div className="pt-6 border-t border-sage/20 dark:border-sage/10">
                  <h4 className="font-bold text-lg mb-3 text-forest dark:text-text-dark-primary flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-emerald" />
                    Shipping Address
                  </h4>
                  <div className="p-4 bg-sage/10 dark:bg-sage/5 rounded-2xl text-sm text-text-muted dark:text-text-dark-muted">
                    <p className="font-semibold text-forest dark:text-text-dark-primary mb-1">
                      {order.shippingInfo.fullName}
                    </p>
                    <p>{order.shippingInfo.address}</p>
                    <p>{order.shippingInfo.city}, {order.shippingInfo.postalCode}</p>
                    <p className="mt-2">Phone: {order.shippingInfo.phone}</p>
                    <p>Email: {order.shippingInfo.email}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
