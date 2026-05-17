import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { adminGetOrderById, adminUpdateOrderStatus } from '../services/api';
import Badge from '../components/Badge';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await adminGetOrderById(id);
      setOrder(response.data);
    } catch (error) {
      console.error('Failed to fetch order:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    try {
      const response = await adminUpdateOrderStatus(id, newStatus);
      setOrder(response.data);
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setUpdating(false);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-textSecondary">Order not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/orders')}
            className="flex items-center gap-2 text-textSecondary hover:text-primary mb-4 transition-colors"
          >
            <FiArrowLeft size={20} />
            Back to Orders
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading text-4xl font-bold text-textPrimary mb-2">
                Order {order._id}
              </h1>
              <p className="text-textSecondary">
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            {getStatusBadge(order.status)}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-surface rounded-2xl shadow-md p-6">
              <h2 className="font-heading text-xl font-semibold text-textPrimary mb-6">
                Order Items
              </h2>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex gap-4 pb-4 border-b border-border last:border-0">
                    <div className="w-20 h-20 bg-background rounded-lg flex items-center justify-center overflow-hidden">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-textSecondary text-sm">No image</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-textPrimary">{item.name}</p>
                      <p className="text-textSecondary text-sm">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-primary">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border space-y-2">
                <div className="flex justify-between text-textSecondary">
                  <span>Subtotal</span>
                  <span>Rs. {order.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-textSecondary">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="flex justify-between text-textSecondary">
                  <span>Tax (18% GST)</span>
                  <span>Rs. {(order.total * 0.18).toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-textPrimary text-lg pt-2 border-t border-border">
                  <span>Total</span>
                  <span>Rs. {(order.total * 1.18).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-2xl shadow-md p-6">
              <h2 className="font-heading text-xl font-semibold text-textPrimary mb-6">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FiMapPin className="text-primary mt-1" size={20} />
                  <div>
                    <p className="font-medium text-textPrimary">{order.shippingAddress.name}</p>
                    <p className="text-textSecondary">{order.shippingAddress.address}</p>
                    <p className="text-textSecondary">
                      {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zip}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FiPhone className="text-primary" size={20} />
                  <p className="text-textSecondary">{order.shippingAddress.phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <FiMail className="text-primary" size={20} />
                  <p className="text-textSecondary">{order.shippingAddress.email}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-surface rounded-2xl shadow-md p-6">
              <h2 className="font-heading text-xl font-semibold text-textPrimary mb-6">
                Update Status
              </h2>
              <div className="space-y-3">
                {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusUpdate(status)}
                    disabled={updating || order.status === status}
                    className={`w-full px-4 py-3 rounded-xl font-medium transition-colors ${
                      order.status === status
                        ? 'bg-primary text-white'
                        : 'bg-background text-textPrimary hover:bg-primary hover:text-white'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-2xl shadow-md p-6">
              <h2 className="font-heading text-xl font-semibold text-textPrimary mb-6">
                Payment Information
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-textSecondary text-sm">Payment Method</p>
                  <p className="font-medium text-textPrimary">{order.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-textSecondary text-sm">Payment Status</p>
                  <Badge variant={order.paymentStatus === 'paid' ? 'success' : 'warning'}>
                    {order.paymentStatus}
                  </Badge>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
