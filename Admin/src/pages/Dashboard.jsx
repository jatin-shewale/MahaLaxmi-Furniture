import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBox, FiShoppingBag, FiClock, FiTrendingUp, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { adminGetStats, adminGetAllOrders } from '../services/api';
import useAdminStore from '../store/adminStore';
import Badge from '../components/Badge';

const Dashboard = () => {
  const navigate = useNavigate();
  const logout = useAdminStore((state) => state.logout);
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, ordersRes] = await Promise.all([
        adminGetStats(),
        adminGetAllOrders(),
      ]);
      setStats(statsRes.data);
      setRecentOrders((statsRes.data.recentOrders || ordersRes.data).slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const statCards = [
    {
      title: 'Total Orders',
      value: stats?.totalOrders || 0,
      icon: <FiShoppingBag size={24} />,
      color: 'bg-primary',
    },
    {
      title: 'Total Revenue',
      value: `Rs. ${(stats?.totalRevenue || 0).toLocaleString()}`,
      icon: <FiTrendingUp size={24} />,
      color: 'bg-success',
    },
    {
      title: 'Pending Orders',
      value: stats?.pendingOrders || 0,
      icon: <FiClock size={24} />,
      color: 'bg-yellow-500',
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts || 0,
      icon: <FiBox size={24} />,
      color: 'bg-accent',
    },
  ];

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
    <div className="min-h-screen bg-background">
      <header className="bg-surface shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-xl">M</span>
              </div>
              <span className="font-heading font-bold text-2xl text-primary">
                MahaLaxmi Admin
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-textSecondary hover:text-primary hover:bg-highlight rounded-lg transition-colors"
            >
              <FiLogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-heading text-4xl font-bold text-textPrimary mb-2">
            Dashboard
          </h1>
          <p className="text-textSecondary">
            Welcome back. Here is what is happening with your store.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-2xl shadow-md p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center`}>
                  <span className="text-white">{card.icon}</span>
                </div>
              </div>
              <p className="text-textSecondary text-sm mb-1">{card.title}</p>
              <p className="font-heading text-3xl font-bold text-textPrimary">{card.value}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl font-semibold text-textPrimary">
              Recent Orders
            </h2>
            <button
              onClick={() => navigate('/orders')}
              className="text-primary hover:underline text-sm font-medium"
            >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-textPrimary">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-textPrimary">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold text-textPrimary">Total</th>
                  <th className="text-left py-3 px-4 font-semibold text-textPrimary">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-textPrimary">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-border hover:bg-highlight transition-colors">
                    <td className="py-3 px-4 font-medium text-textPrimary">{order._id}</td>
                    <td className="py-3 px-4 text-textSecondary">{order.shippingAddress.name}</td>
                    <td className="py-3 px-4 font-semibold text-primary">Rs. {order.total.toLocaleString()}</td>
                    <td className="py-3 px-4">{getStatusBadge(order.status)}</td>
                    <td className="py-3 px-4 text-textSecondary">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
