import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCreditCard, FiMapPin } from 'react-icons/fi';
import useCartStore from '../store/cartStore';
import useUserStore from '../store/userStore';
import Button from '../components/Button';
import Input from '../components/Input';
import { createOrder, createPaymentOrder, verifyPayment } from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCartStore();
  const user = useUserStore((state) => state.user);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    state: '',
    zip: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const loadRazorpayScript = () =>
    new Promise((resolve, reject) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error('Unable to load Razorpay checkout'));
      document.body.appendChild(script);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const orderResponse = await createOrder({
        items: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        paymentType: paymentMethod === 'online' ? 'ONLINE' : 'COD',
        shippingAddress: formData,
      });

      if (paymentMethod === 'cod') {
        clearCart();
        navigate('/orders');
        return;
      }

      await loadRazorpayScript();
      const paymentOrder = await createPaymentOrder(orderResponse.data._id);

      const razorpay = new window.Razorpay({
        key: paymentOrder.key,
        amount: paymentOrder.amount,
        currency: paymentOrder.currency,
        name: 'MahaLaxmi Furniture',
        description: `Order ${orderResponse.data._id}`,
        order_id: paymentOrder.razorpayOrderId,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#7c4a2f',
        },
        handler: async (response) => {
          await verifyPayment({
            orderId: orderResponse.data._id,
            ...response,
          });
          clearCart();
          navigate('/orders');
        },
      });

      razorpay.on('payment.failed', () => {
        setError('Payment failed. Please try again.');
      });

      razorpay.open();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = getCartTotal();
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-textSecondary hover:text-primary mb-4 transition-colors"
          >
            <FiArrowLeft size={20} />
            Back
          </button>
          <h1 className="font-heading text-4xl font-bold text-textPrimary mb-2">
            Checkout
          </h1>
          <p className="text-textSecondary">
            Complete your order
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface rounded-2xl shadow-md p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <FiMapPin size={24} className="text-primary" />
                <h2 className="font-heading text-xl font-semibold text-textPrimary">
                  Shipping Address
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name" name="name" value={formData.name} onChange={handleInputChange} required />
                <Input label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                <Input label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required />
                <Input label="City" name="city" value={formData.city} onChange={handleInputChange} required />
                <Input label="State" name="state" value={formData.state} onChange={handleInputChange} required />
                <Input label="ZIP Code" name="zip" value={formData.zip} onChange={handleInputChange} required />
                <div className="md:col-span-2">
                  <Input label="Address" name="address" value={formData.address} onChange={handleInputChange} required />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface rounded-2xl shadow-md p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <FiCreditCard size={24} className="text-primary" />
                <h2 className="font-heading text-xl font-semibold text-textPrimary">
                  Payment Method
                </h2>
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-4 p-4 border-2 border-border rounded-xl cursor-pointer hover:border-primary transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 accent-primary"
                  />
                  <div>
                    <p className="font-medium text-textPrimary">Cash on Delivery</p>
                    <p className="text-sm text-textSecondary">Pay when you receive your order</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 border-2 border-border rounded-xl cursor-pointer hover:border-primary transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 accent-primary"
                  />
                  <div>
                    <p className="font-medium text-textPrimary">Online Payment</p>
                    <p className="text-sm text-textSecondary">Pay securely with Razorpay</p>
                  </div>
                </label>
              </div>
            </motion.div>

            {error && (
              <div className="bg-error/10 text-error rounded-xl px-4 py-3">
                {error}
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-surface rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="font-heading text-xl font-semibold text-textPrimary mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item._id} className="flex gap-4">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-textPrimary text-sm line-clamp-2">
                        {item.name}
                      </p>
                      <p className="text-textSecondary text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-textPrimary">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between text-textSecondary">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-textSecondary">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="flex justify-between text-textSecondary">
                  <span>Tax (18% GST)</span>
                  <span>Rs. {tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold text-textPrimary text-xl">
                  <span>Total</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <Button type="submit" className="w-full mt-6" disabled={loading}>
                {loading ? 'Processing...' : paymentMethod === 'online' ? 'Pay with Razorpay' : 'Place Order'}
              </Button>

              <p className="text-xs text-textSecondary text-center mt-4">
                By placing this order, you agree to our Terms & Conditions
              </p>
            </div>
          </motion.div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
