import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiUpload } from 'react-icons/fi';
import { adminGetProductById, adminCreateProduct, adminUpdateProduct } from '../services/api';
import Button from '../components/Button';
import Input from '../components/Input';

const ProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'furniture',
    stock: '',
    images: [],
    existingImages: [],
  });
  const [imagePreview, setImagePreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await adminGetProductById(id);
      const product = response.data;
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        stock: product.stock,
        images: [],
        existingImages: product.images || [],
      });
      setImagePreview(product.images || []);
    } catch (error) {
      console.error('Failed to fetch product:', error);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setFormData({
      ...formData,
      images: files,
    });
    setImagePreview(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10),
      };

      if (isEdit) {
        await adminUpdateProduct(id, productData);
      } else {
        await adminCreateProduct(productData);
      }

      navigate('/products');
    } catch (error) {
      console.error('Failed to save product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/products')}
            className="flex items-center gap-2 text-textSecondary hover:text-primary mb-4 transition-colors"
          >
            <FiArrowLeft size={20} />
            Back to Products
          </button>
          <h1 className="font-heading text-4xl font-bold text-textPrimary mb-2">
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </h1>
          <p className="text-textSecondary">
            {isEdit ? 'Update product information' : 'Add a new product to your inventory'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface rounded-2xl shadow-md p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Product Images
              </label>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors">
                {imagePreview.length > 0 ? (
                  <div>
                    <div className="grid grid-cols-2 gap-4">
                      {imagePreview.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview([]);
                        setFormData({ ...formData, images: [], existingImages: [] });
                      }}
                      className="mt-4 px-4 py-2 bg-error text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Clear Images
                    </button>
                  </div>
                ) : (
                  <div>
                    <FiUpload size={48} className="text-textSecondary mx-auto mb-4" />
                    <p className="text-textSecondary mb-2">
                      Click to upload or drag and drop
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="text-primary hover:underline cursor-pointer"
                    >
                      Browse files
                    </label>
                  </div>
                )}
              </div>
            </div>

            <Input
              label="Product Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              required
            />

            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                placeholder="Enter product description"
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-border bg-surface text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Price (Rs.)"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                required
              />

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-surface text-textPrimary focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="furniture">Furniture</option>
                  <option value="home_decor">Home Decor</option>
                  <option value="electronics">Electronics</option>
                </select>
              </div>
            </div>

            <Input
              label="Stock Quantity"
              name="stock"
              type="number"
              value={formData.stock}
              onChange={handleInputChange}
              placeholder="0"
              required
            />

            <div className="flex gap-4">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/products')}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductForm;
