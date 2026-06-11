import axios from 'axios';
import { useDeliveryStore } from '../store/useStore';

const API_URL = 'http://192.168.1.11:3000/api'; 

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = useDeliveryStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
