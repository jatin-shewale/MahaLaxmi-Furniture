import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiStar, FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi';
import useProductStore from '../store/productStore';
import useCartStore from '../store/cartStore';
import Button from '../components/Button';
import Badge from '../components/Badge';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentProduct, loading, fetchProductById } = useProductStore();
  const addToCart = useCartStore((state) => state.addToCart);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    fetchProductById(id);
  }, [id]);

  useEffect(() => {
    if (currentProduct) {
      setSelectedImage(0);
    }
  }, [currentProduct]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(currentProduct);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= currentProduct?.stock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-textSecondary text-lg">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-textSecondary hover:text-primary mb-8 transition-colors"
        >
          <FiArrowLeft size={20} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="bg-surface rounded-2xl overflow-hidden shadow-lg mb-4">
              <img
                src={currentProduct.images[selectedImage]}
                alt={currentProduct.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {currentProduct.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {currentProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-primary' : 'border-border'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${currentProduct.name} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Badge variant="accent" className="mb-4">
              {currentProduct.categoryLabel || currentProduct.category}
            </Badge>

            <h1 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              {currentProduct.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <FiStar className="text-yellow-500" size={20} />
                <span className="font-semibold text-textPrimary">{currentProduct.rating}</span>
              </div>
              <span className="text-textSecondary">({currentProduct.reviews} reviews)</span>
            </div>

            <p className="text-3xl font-bold text-primary mb-6">
              Rs. {currentProduct.price.toLocaleString()}
            </p>

            <p className="text-textSecondary mb-8 leading-relaxed">
              {currentProduct.description}
            </p>

            <div className="mb-8">
              {currentProduct.stock > 10 ? (
                <Badge variant="success">In Stock ({currentProduct.stock} available)</Badge>
              ) : currentProduct.stock > 0 ? (
                <Badge variant="warning">Low Stock ({currentProduct.stock} available)</Badge>
              ) : (
                <Badge variant="error">Out of Stock</Badge>
              )}
            </div>

            <div className="flex items-center gap-4 mb-8">
              <span className="font-medium text-textPrimary">Quantity:</span>
              <div className="flex items-center border-2 border-border rounded-xl">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity === 1}
                  className="p-3 hover:bg-highlight transition-colors disabled:opacity-50"
                >
                  <FiMinus size={20} />
                </button>
                <span className="px-4 py-3 font-semibold text-textPrimary">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= currentProduct.stock}
                  className="p-3 hover:bg-highlight transition-colors disabled:opacity-50"
                >
                  <FiPlus size={20} />
                </button>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <Button
                onClick={handleAddToCart}
                disabled={currentProduct.stock === 0}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <FiShoppingCart size={20} />
                Add to Cart
              </Button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 rounded-xl border-2 transition-colors ${
                  isWishlisted
                    ? 'border-error text-error bg-error/10'
                    : 'border-border text-textSecondary hover:border-primary hover:text-primary'
                }`}
              >
                <FiHeart size={24} className={isWishlisted ? 'fill-current' : ''} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
