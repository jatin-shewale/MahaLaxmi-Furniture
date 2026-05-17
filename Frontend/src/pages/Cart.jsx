import { motion } from 'framer-motion';
import { FiTrash2, FiArrowLeft, FiShoppingBag } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import Button from '../components/Button';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCartStore();
  
  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };
  
  const handleRemove = (productId) => {
    removeFromCart(productId);
  };
  
  const handleCheckout = () => {
    navigate('/checkout');
  };
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <FiShoppingBag size={64} className="text-textSecondary mx-auto mb-4" />
            <h2 className="font-heading text-3xl font-bold text-textPrimary mb-2">
              Your cart is empty
            </h2>
            <p className="text-textSecondary mb-8">
              Add some beautiful furniture to your cart
            </p>
            <Button onClick={() => navigate('/products')}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            Shopping Cart
          </h1>
          <p className="text-textSecondary">
            {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface rounded-2xl shadow-md p-6 flex gap-6"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-xl"
                />
                
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-semibold text-textPrimary mb-2">
                    {item.name}
                  </h3>
                  <p className="text-textSecondary text-sm mb-4">{item.category}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border-2 border-border rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                        className="p-2 hover:bg-highlight transition-colors"
                      >
                        <FiMinus size={16} />
                      </button>
                      <span className="px-4 py-2 font-semibold text-textPrimary">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                        className="p-2 hover:bg-highlight transition-colors"
                      >
                        <FiPlus size={16} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                  <p className="text-sm text-textSecondary">
                    ₹{item.price.toLocaleString()} each
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-surface rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="font-heading text-xl font-semibold text-textPrimary mb-6">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-textSecondary">
                  <span>Subtotal</span>
                  <span>₹{getCartTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-textSecondary">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="flex justify-between text-textSecondary">
                  <span>Tax (18% GST)</span>
                  <span>₹{(getCartTotal() * 0.18).toLocaleString()}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between font-bold text-textPrimary text-lg">
                  <span>Total</span>
                  <span>₹{(getCartTotal() * 1.18).toLocaleString()}</span>
                </div>
              </div>
              
              <Button
                onClick={handleCheckout}
                className="w-full mb-4"
              >
                Proceed to Checkout
              </Button>
              
              <Button
                variant="outline"
                onClick={() => navigate('/products')}
                className="w-full"
              >
                Continue Shopping
              </Button>
              
              <button
                onClick={clearCart}
                className="w-full mt-4 text-error hover:underline text-sm"
              >
                Clear Cart
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
