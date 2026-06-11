import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://192.168.1.11:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('comercioToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
