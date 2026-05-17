import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mf_user_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const normalizeProduct = (product) => ({
  ...product,
  categoryLabel:
    product.category === 'home_decor'
      ? 'Home Decor'
      : product.category.charAt(0).toUpperCase() + product.category.slice(1),
  rating: product.rating ?? 4.8,
  reviews: product.reviews ?? 0,
});

const normalizeOrder = (order) => ({
  ...order,
  total: order.totalAmount,
  paymentMethod: order.paymentType,
  items: order.items.map((item) => ({
    ...item,
    name: item.product?.name || 'Product',
    image: item.product?.images?.[0] || '',
  })),
});

export const getProducts = async (filters = {}) => {
  const response = await api.get('/products', { params: filters });
  return {
    ...response,
    data: response.data.data.map(normalizeProduct),
    pagination: response.data.pagination,
  };
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return {
    ...response,
    data: normalizeProduct(response.data.data),
  };
};

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return {
    ...response,
    data: response.data.data,
    message: response.data.message,
  };
};

export const verifyOtp = async (payload) => {
  const response = await api.post('/auth/verify-otp', payload);
  return {
    ...response,
    data: response.data.data,
    message: response.data.message,
  };
};

export const resendOtp = async (email) => {
  const response = await api.post('/auth/resend-otp', { email });
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return {
    ...response,
    data: response.data.data,
    message: response.data.message,
  };
};

export const createOrder = async (orderData) => {
  const response = await api.post('/orders', orderData);
  return {
    ...response,
    data: normalizeOrder(response.data.data),
    message: response.data.message,
  };
};

export const getOrders = async () => {
  const response = await api.get('/orders/my');
  return {
    ...response,
    data: response.data.data.map(normalizeOrder),
  };
};

export const getOrderById = async (orderId) => {
  const response = await api.get(`/orders/${orderId}`);
  return {
    ...response,
    data: normalizeOrder(response.data.data),
  };
};

export const createPaymentOrder = async (orderId) => {
  const response = await api.post('/payment/create-order', { orderId });
  return response.data.data;
};

export const verifyPayment = async (payload) => {
  const response = await api.post('/payment/verify', payload);
  return {
    ...response,
    data: normalizeOrder(response.data.data),
    message: response.data.message,
  };
};

export default api;
