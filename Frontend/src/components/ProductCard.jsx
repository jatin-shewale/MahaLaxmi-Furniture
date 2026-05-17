import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/products/${product._id}`)}
      className="bg-surface rounded-2xl shadow-md hover:shadow-xl overflow-hidden cursor-pointer group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors">
          <FiHeart className="text-textSecondary hover:text-error" size={20} />
        </button>
        {product.stock < 10 && product.stock > 0 && (
          <span className="absolute top-4 left-4 bg-error text-white px-3 py-1 rounded-full text-xs font-medium">
            Low Stock
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-4 left-4 bg-textSecondary text-white px-3 py-1 rounded-full text-xs font-medium">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-5">
        <span className="text-xs font-medium text-accent uppercase tracking-wider">
          {product.categoryLabel || product.category}
        </span>
        <h3 className="font-heading text-lg font-semibold text-textPrimary mt-1 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          <span className="text-yellow-500">*</span>
          <span className="text-sm font-medium text-textPrimary">{product.rating}</span>
          <span className="text-sm text-textSecondary">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            Rs. {product.price.toLocaleString()}
          </span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`p-3 rounded-xl ${product.stock === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-primary hover:bg-secondary'} text-white shadow-md transition-colors`}
          >
            <FiShoppingCart size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
