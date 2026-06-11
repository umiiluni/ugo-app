import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import socket from '../services/socket';
import { storeToken, getToken, removeToken } from '../utils/storage';
import { startLocationTracking, stopLocationTracking } from '../services/location';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isWorking, setIsWorking] = useState(false);
  const [activePedido, setActivePedido] = useState(null);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const token = await getToken();
      if (token) {
        setUser({ token }); // Simplificado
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
      if (userData.rol !== 'DELIVERY') {
        throw new Error('Esta cuenta no es de repartidor');
      }
      await storeToken(token);
      setUser(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Error al iniciar sesión' };
    }
  };

  const register = async (nombre, email, password, telefono) => {
    try {
      const response = await api.post('/auth/register', { 
        nombre, email, password, telefono, rol: 'DELIVERY' 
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
    await stopJornada();
    await removeToken();
    setUser(null);
  };

  const startJornada = async () => {
    try {
      socket.connect();
      socket.emit('join', user.id);
      await startLocationTracking(user.id, activePedido?.id);
      setIsWorking(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const stopJornada = async () => {
    stopLocationTracking();
    socket.disconnect();
    setIsWorking(false);
  };

  return (
    <AuthContext.Provider value={{ 
      user, loading, login, register, logout,
      isWorking, startJornada, stopJornada,
      activePedido, setActivePedido
    }}>
      {children}
    </AuthContext.Provider>
  );
};
