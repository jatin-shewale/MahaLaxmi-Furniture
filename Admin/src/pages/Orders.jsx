import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiFilter } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { adminGetAllOrders } from '../services/api';
import Badge from '../components/Badge';

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await adminGetAllOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders =
    filterStatus === 'All'
      ? orders
      : orders.filter((order) => order.status === filterStatus.toLowerCase());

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

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-heading text-4xl font-bold text-textPrimary mb-2">
              Orders
            </h1>
            <p className="text-textSecondary">
              Manage and track customer orders
            </p>
          </div>

          <div className="flex items-center gap-2">
            <FiFilter size={20} className="text-textSecondary" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 rounded-xl border-2 border-border bg-surface text-textPrimary focus:outline-none focus:border-primary transition-colors"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-background border-b border-border">
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Order ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Customer</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Items</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Total</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Payment</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Date</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="border-b border-border hover:bg-highlight transition-colors">
                    <td className="py-4 px-6 font-medium text-textPrimary">{order._id}</td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-textPrimary">{order.shippingAddress.name}</p>
                        <p className="text-sm text-textSecondary">{order.shippingAddress.city}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-textSecondary">{order.items.length} items</td>
                    <td className="py-4 px-6 font-semibold text-primary">
                      Rs. {order.total.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <Badge variant="accent">{order.paymentMethod}</Badge>
                    </td>
                    <td className="py-4 px-6">{getStatusBadge(order.status)}</td>
                    <td className="py-4 px-6 text-textSecondary">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => navigate(`/orders/${order._id}`)}
                        className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        <FiEye size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <p className="text-textSecondary">No orders found</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Orders;
