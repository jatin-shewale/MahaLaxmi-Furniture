import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiSend } from 'react-icons/fi';
import Button from '../components/Button';
import Input from '../components/Input';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would integrate with the backend API
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  
  const contactInfo = [
    {
      icon: <FiMapPin size={24} />,
      title: 'Address',
      content: '123 Furniture Street, Mumbai, Maharashtra 400001',
    },
    {
      icon: <FiPhone size={24} />,
      title: 'Phone',
      content: '+91 98765 43210',
    },
    {
      icon: <FiMail size={24} />,
      title: 'Email',
      content: 'info@mahalaxmi.com',
    },
  ];
  
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-5xl font-bold text-textPrimary mb-4">
            Contact Us
          </h1>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-surface rounded-2xl shadow-md p-8">
              <h2 className="font-heading text-2xl font-semibold text-textPrimary mb-6">
                Send us a Message
              </h2>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-success text-3xl">✓</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-textPrimary mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-textSecondary">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-surface text-textPrimary focus:outline-none focus:border-primary transition-colors"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="order">Order Related</option>
                      <option value="product">Product Information</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-surface text-textPrimary focus:outline-none focus:border-primary transition-colors resize-none"
                      required
                      placeholder="Write your message here..."
                    />
                  </div>
                  <Button type="submit" className="w-full flex items-center justify-center gap-2">
                    <FiSend size={20} />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-surface rounded-2xl shadow-md p-8">
              <h2 className="font-heading text-2xl font-semibold text-textPrimary mb-6">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary">{info.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-textPrimary mb-1">{info.title}</h3>
                      <p className="text-textSecondary">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="bg-surface rounded-2xl shadow-md overflow-hidden">
              <div className="h-64 bg-background flex items-center justify-center">
                <div className="text-center">
                  <FiMapPin size={48} className="text-textSecondary mx-auto mb-4" />
                  <p className="text-textSecondary">Map Integration Coming Soon</p>
                  <p className="text-sm text-textSecondary mt-2">
                    123 Furniture Street, Mumbai, Maharashtra 400001
                  </p>
                </div>
              </div>
            </div>
            
            {/* Business Hours */}
            <div className="bg-surface rounded-2xl shadow-md p-8">
              <h2 className="font-heading text-2xl font-semibold text-textPrimary mb-6">
                Business Hours
              </h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-textSecondary">Monday - Friday</span>
                  <span className="text-textPrimary font-medium">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Saturday</span>
                  <span className="text-textPrimary font-medium">10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Sunday</span>
                  <span className="text-textPrimary font-medium">Closed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
