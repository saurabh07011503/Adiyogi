// Centralized API service using axios
import axios from 'axios';

const api = axios.create({
    baseURL: 'https://adiyogi-api.onrender.com/api',
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ===== PRODUCTS =====
export const getProducts = (category = '') =>
    api.get(`/products${category ? `?category=${category}` : ''}`);

export const getProductById = (id) => api.get(`/products/${id}`);

export const createProduct = (data) => api.post('/products', data, {
    headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {}
});

export const updateProduct = (id, data) => api.put(`/products/${id}`, data, {
    headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {}
});

export const deleteProduct = (id) => api.delete(`/products/${id}`);

// ===== CONTACTS =====
export const submitContact = (data) => api.post('/contacts', data);
export const getContacts = () => api.get('/contacts');
export const deleteContact = (id) => api.delete(`/contacts/${id}`);

// ===== USER PROFILE =====
export const getProfile = () => api.get('/users/profile');

export const updateProfile = (data) => api.put('/users/profile', data);

// ===== AUTH =====
export const adminLogin = (data) => api.post('/auth/login', data);

export const verifyAdminToken = () => api.get('/auth/verify');

export default api;
