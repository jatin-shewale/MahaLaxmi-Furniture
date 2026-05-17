import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiCheckCircle, FiTruck } from 'react-icons/fi';
import { getOrders } from '../services/api';
import Badge from '../components/Badge';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'warning',
      confirmed: 'info',
      shipped: 'info',
      delivered: 'success',
      cancelled: 'error',
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FiPackage size={24} />,
      confirmed: <FiPackage size={24} />,
      shipped: <FiTruck size={24} />,
      delivered: <FiCheckCircle size={24} />,
    };
    return icons[status] || <FiPackage size={24} />;
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-heading text-4xl font-bold text-textPrimary mb-2">
            My Orders
          </h1>
          <p className="text-textSecondary">
            Track and manage your orders
          </p>
        </motion.div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage size={64} className="text-textSecondary mx-auto mb-4" />
            <h2 className="font-heading text-3xl font-bold text-textPrimary mb-2">
              No orders yet
            </h2>
            <p className="text-textSecondary mb-8">
              Start shopping to see your orders here
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface rounded-2xl shadow-md overflow-hidden"
              >
                <div className="bg-background p-6 border-b border-border">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-textSecondary">Order ID</p>
                      <p className="font-heading font-semibold text-textPrimary">{order._id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-textSecondary">Order Date</p>
                      <p className="font-medium text-textPrimary">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div>{getStatusBadge(order.status)}</div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex gap-4">
                        <div className="w-20 h-20 bg-background rounded-lg flex items-center justify-center overflow-hidden">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <FiPackage className="text-textSecondary" size={32} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-textPrimary">{item.name}</p>
                          <p className="text-textSecondary text-sm">Quantity: {item.quantity}</p>
                          <p className="font-semibold text-primary mt-1">
                            Rs. {item.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-background p-6 border-t border-border">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-textSecondary">
                      {getStatusIcon(order.status)}
                      <span className="text-sm">
                        {order.status === 'delivered'
                          ? 'Delivered to your address'
                          : order.status === 'shipped'
                            ? 'On the way to your address'
                            : 'Processing your order'}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-textSecondary">Total Amount</p>
                      <p className="font-heading text-2xl font-bold text-primary">
                        Rs. {order.total.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
