import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiHeart } from 'react-icons/fi';

const About = () => {
  const values = [
    {
      icon: <FiAward size={40} />,
      title: 'Quality Craftsmanship',
      description: 'Every piece is handcrafted by skilled artisans using premium materials and traditional techniques.',
    },
    {
      icon: <FiUsers size={40} />,
      title: 'Customer First',
      description: 'We prioritize customer satisfaction with exceptional service and support throughout your journey.',
    },
    {
      icon: <FiHeart size={40} />,
      title: 'Sustainable Practices',
      description: 'Committed to environmental responsibility with eco-friendly materials and sustainable manufacturing.',
    },
  ];
  
  const milestones = [
    { year: '2010', title: 'Founded', description: 'Started as a small family workshop' },
    { year: '2015', title: 'Expansion', description: 'Opened first showroom in Mumbai' },
    { year: '2020', title: 'Digital Launch', description: 'Launched online store across India' },
    { year: '2024', title: 'National Presence', description: 'Serving customers in 50+ cities' },
  ];
  
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-5xl font-bold text-textPrimary mb-4">
            Our Story
          </h1>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Crafting beautiful furniture since 2010, MahaLaxmi has been transforming homes across India with premium wooden furniture.
          </p>
        </motion.div>
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <img
              src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800"
              alt="Craftsmanship"
              className="rounded-2xl shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="font-heading text-3xl font-bold text-textPrimary mb-6">
              A Legacy of Excellence
            </h2>
            <p className="text-textSecondary mb-4 leading-relaxed">
              MahaLaxmi Furniture was born from a passion for creating beautiful, functional spaces. What started as a small family workshop has grown into one of India's most trusted names in premium wooden furniture.
            </p>
            <p className="text-textSecondary mb-4 leading-relaxed">
              Our journey began in 2010 with a simple mission: to craft furniture that combines traditional craftsmanship with modern design. Every piece we create tells a story of dedication, skill, and attention to detail.
            </p>
            <p className="text-textSecondary leading-relaxed">
              Today, we continue to honor our roots while embracing innovation. Our team of skilled artisans works with the finest materials to create furniture that stands the test of time.
            </p>
          </motion.div>
        </div>
        
        {/* Values Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              Our Values
            </h2>
            <p className="text-textSecondary text-lg">
              The principles that guide everything we do
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface p-8 rounded-2xl shadow-md text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary">{value.icon}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-textPrimary mb-3">
                  {value.title}
                </h3>
                <p className="text-textSecondary">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Milestones */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              Our Journey
            </h2>
            <p className="text-textSecondary text-lg">
              Key milestones in our growth story
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary text-white p-6 rounded-2xl text-center"
              >
                <p className="font-heading text-4xl font-bold mb-2">{milestone.year}</p>
                <h3 className="font-semibold text-lg mb-2">{milestone.title}</h3>
                <p className="text-highlight/80 text-sm">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Image Gallery */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl font-bold text-textPrimary mb-4">
              Our Workshop
            </h2>
            <p className="text-textSecondary text-lg">
              Where craftsmanship meets creativity
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600"
              alt="Workshop"
              className="rounded-2xl shadow-md h-64 object-cover w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600"
              alt="Crafting"
              className="rounded-2xl shadow-md h-64 object-cover w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1565834255234-f78e8a8c7e3c?w=600"
              alt="Detail"
              className="rounded-2xl shadow-md h-64 object-cover w-full"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
