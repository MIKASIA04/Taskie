import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// ✅ FIXED INTERCEPTOR
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  // 🔥 ONLY attach if token EXISTS
  if (token && token !== "null" && token !== "undefined") {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;