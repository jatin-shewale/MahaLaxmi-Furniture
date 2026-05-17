import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiTruck, FiShield, FiHeadphones } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import useProductStore from '../store/productStore';
import { useEffect } from 'react';

const Home = () => {
  const { products, fetchProducts } = useProductStore();
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  const featuredProducts = products.slice(0, 4);
  
  const features = [
    {
      icon: <FiTruck size={32} />,
      title: 'Free Shipping',
      description: 'Free shipping on orders above ₹10,000',
    },
    {
      icon: <FiShield size={32} />,
      title: 'Quality Guarantee',
      description: '5-year warranty on all furniture',
    },
    {
      icon: <FiHeadphones size={32} />,
      title: '24/7 Support',
      description: 'Dedicated customer support team',
    },
  ];
  
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      text: 'The quality of the furniture is exceptional. The dining table has become the centerpiece of our home.',
      rating: 5,
    },
    {
      name: 'Rahul Verma',
      location: 'Delhi',
      text: 'Beautiful craftsmanship and excellent service. The sofa is incredibly comfortable.',
      rating: 5,
    },
    {
      name: 'Anita Patel',
      location: 'Bangalore',
      text: 'Premium quality at reasonable prices. The wardrobe looks stunning in my bedroom.',
      rating: 5,
    },
  ];
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/90 z-10" />
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Premium Wooden Furniture
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-highlight mb-8"
          >
            Handcrafted elegance for your dream home
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/products">
              <button className="bg-accent text-textPrimary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-highlight transition-colors flex items-center gap-2 mx-auto">
                Shop Now <FiArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              Shop by Category
            </h2>
            <p className="text-textSecondary text-lg">
              Explore our curated collection of premium furniture
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Furniture', 'Home Decor', 'Accessories'].map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative h-64 rounded-2xl overflow-hidden cursor-pointer group"
              >
                <img
                  src={`https://source.unsplash.com/800x600/?${category.toLowerCase().replace(' ', '-')},furniture`}
                  alt={category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-6">
                  <h3 className="font-heading text-2xl font-bold text-white">{category}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              Featured Products
            </h2>
            <p className="text-textSecondary text-lg">
              Handpicked favorites from our collection
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/products">
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-colors">
                View All Products
              </button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              Why Choose Us
            </h2>
            <p className="text-textSecondary text-lg">
              Experience the MahaLaxmi difference
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary">{feature.icon}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-textPrimary mb-2">
                  {feature.title}
                </h3>
                <p className="text-textSecondary">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              What Our Customers Say
            </h2>
            <p className="text-textSecondary text-lg">
              Real reviews from satisfied customers
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background p-8 rounded-2xl shadow-md"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-500" size={20} />
                  ))}
                </div>
                <p className="text-textSecondary mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-textPrimary">{testimonial.name}</p>
                  <p className="text-sm text-textSecondary">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
