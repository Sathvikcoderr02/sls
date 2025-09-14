// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    SIGNUP: `${API_BASE_URL}/api/auth/signup`,
    LOGOUT: `${API_BASE_URL}/api/auth/logout`,
  },
  PRODUCTS: {
    BASE: `${API_BASE_URL}/api/products`,
    FEATURED: `${API_BASE_URL}/api/products/featured`,
    CATEGORY: (category) => `${API_BASE_URL}/api/products/category/${category}`,
  },
  CART: {
    BASE: `${API_BASE_URL}/api/cart`,
  }
};

export default API_BASE_URL;
