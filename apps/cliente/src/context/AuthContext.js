import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import { storeToken, getToken, removeToken } from '../utils/storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const token = await getToken();
      if (token) {
        // Podríamos tener un endpoint /me para validar el token y obtener datos del usuario
        // Por ahora, si hay token, asumimos logueado o podrías decodificar el JWT
        setUser({ token }); 
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;
      await storeToken(token);
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Error al iniciar sesión' };
    }
  };

  const register = async (nombre, email, password, telefono) => {
    try {
      const response = await api.post('/auth/register', { 
        nombre, email, password, telefono, rol: 'CLIENTE' 
      });
      const { token, user: userData } = response.data;
      await storeToken(token);
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Error al registrarse' };
    }
  };

  const logout = async () => {
    await removeToken();
    setUser(null);
    setCart([]);
  };

  // Funciones del Carrito
  const addToCart = (product, comercioId) => {
    setCart((prevCart) => {
      // Si el carrito tiene productos de otro comercio, lo vaciamos (regla común en delivery)
      if (prevCart.length > 0 && prevCart[0].id_comercio !== comercioId) {
        return [{ ...product, quantity: 1 }];
      }
      
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === productId);
      if (existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter(item => item.id !== productId);
    });
  };

  const clearCart = () => setCart([]);

  return (
    <AuthContext.Provider value={{ 
      user, loading, login, register, logout, 
      cart, addToCart, removeFromCart, clearCart 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
