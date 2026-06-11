import axios from 'axios';
import { getToken } from '../utils/storage';

// IMPORTANTE: En emulador Android, localhost es 10.0.2.2.
// En dispositivo físico, usa la IP de tu computadora.
const API_URL = 'http://192.168.1.11:3000/api'; 

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
