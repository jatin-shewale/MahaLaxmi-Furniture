import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { adminGetAllProducts, adminDeleteProduct } from '../services/api';
import Badge from '../components/Badge';

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await adminGetAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await adminDeleteProduct(id);
        setProducts(products.filter((product) => product._id !== id));
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.categoryLabel || product.category).toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              Products
            </h1>
            <p className="text-textSecondary">
              Manage your product inventory
            </p>
          </div>
          <button
            onClick={() => navigate('/products/add')}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-secondary transition-colors"
          >
            <FiPlus size={20} />
            Add Product
          </button>
        </motion.div>

        <div className="bg-surface rounded-2xl shadow-md p-6 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-border bg-surface text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface rounded-2xl shadow-md overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-background border-b border-border">
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Product</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Category</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Price</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Stock</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Rating</th>
                  <th className="text-left py-4 px-6 font-semibold text-textPrimary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product._id} className="border-b border-border hover:bg-highlight transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium text-textPrimary">{product.name}</p>
                          <p className="text-sm text-textSecondary line-clamp-1">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Badge variant="accent">{product.categoryLabel || product.category}</Badge>
                    </td>
                    <td className="py-4 px-6 font-semibold text-primary">
                      Rs. {product.price.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <Badge variant={product.stock < 10 ? 'warning' : 'success'}>
                        {product.stock}
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">*</span>
                        <span className="font-medium text-textPrimary">{product.rating}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/products/edit/${product._id}`)}
                          className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                        >
                          <FiEdit size={20} />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
                        >
                          <FiTrash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-textSecondary">No products found</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
