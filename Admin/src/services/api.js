import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mf_admin_token');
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

export const adminLogin = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  const { user, token } = response.data.data;

  if (user.role !== 'admin') {
    throw new Error('This account does not have admin access');
  }

  return {
    ...response,
    data: {
      admin: user,
      token,
    },
  };
};

export const adminGetAllProducts = async () => {
  const response = await api.get('/products', {
    params: { page: 1, limit: 100 },
  });
  return {
    ...response,
    data: response.data.data.map(normalizeProduct),
  };
};

export const adminGetProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return {
    ...response,
    data: normalizeProduct(response.data.data),
  };
};

export const adminCreateProduct = async (productData) => {
  const formData = new FormData();
  formData.append('name', productData.name);
  formData.append('description', productData.description);
  formData.append('price', productData.price);
  formData.append('category', productData.category);
  formData.append('stock', productData.stock);
  productData.images.forEach((image) => formData.append('images', image));

  const response = await api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return {
    ...response,
    data: normalizeProduct(response.data.data),
  };
};

export const adminUpdateProduct = async (id, productData) => {
  const formData = new FormData();
  formData.append('name', productData.name);
  formData.append('description', productData.description);
  formData.append('price', productData.price);
  formData.append('category', productData.category);
  formData.append('stock', productData.stock);
  productData.existingImages.forEach((image) => formData.append('existingImages', image));
  productData.images.forEach((image) => {
    if (image instanceof File) {
      formData.append('images', image);
    }
  });

  const response = await api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return {
    ...response,
    data: normalizeProduct(response.data.data),
  };
};

export const adminDeleteProduct = async (id) => api.delete(`/products/${id}`);

export const adminGetAllOrders = async () => {
  const response = await api.get('/admin/orders');
  return {
    ...response,
    data: response.data.data.map(normalizeOrder),
  };
};

export const adminGetOrderById = async (orderId) => {
  const response = await api.get(`/orders/${orderId}`);
  return {
    ...response,
    data: normalizeOrder(response.data.data),
  };
};

export const adminUpdateOrderStatus = async (orderId, status) => {
  const response = await api.put(`/admin/orders/${orderId}/status`, { status });
  return {
    ...response,
    data: normalizeOrder(response.data.data),
  };
};

export const adminGetStats = async () => {
  const response = await api.get('/admin/dashboard');
  return {
    ...response,
    data: response.data.data,
  };
};

export default api;
