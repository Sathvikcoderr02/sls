// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    SIGNUP: `${API_BASE_URL}/api/auth/signup`,
    LOGOUT: `${API_BASE_URL}/api/auth/logout`,
  },
  FACULTY: {
    GET_ALL: `${API_BASE_URL}/api/faculty`,
    CREATE: `${API_BASE_URL}/api/faculty`,
    UPDATE: (id) => `${API_BASE_URL}/api/faculty/${id}`,
    DELETE: (id) => `${API_BASE_URL}/api/faculty/${id}`,
  },
  UPLOAD: {
    FACULTY_PHOTO: `${API_BASE_URL}/api/upload/faculty-photo`,
  },
  HERO_IMAGE: {
    GET: (page) => `${API_BASE_URL}/api/hero-image/${page}`,
    GET_ALL: `${API_BASE_URL}/api/hero-image`,
    UPLOAD: `${API_BASE_URL}/api/hero-image/upload`,
    UPDATE: (id) => `${API_BASE_URL}/api/hero-image/${id}`,
    DELETE: (id) => `${API_BASE_URL}/api/hero-image/${id}`,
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
