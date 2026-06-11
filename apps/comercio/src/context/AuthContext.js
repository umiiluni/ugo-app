import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [comercio, setComercio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('comercioToken');
    if (token) {
      // En una app real, validaríamos el token aquí
      const savedUser = JSON.parse(localStorage.getItem('comercioUser'));
      const savedComercio = JSON.parse(localStorage.getItem('comercioData'));
      setUser(savedUser);
      setComercio(savedComercio);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;
      
      if (userData.rol !== 'COMERCIO') {
        throw new Error('Esta cuenta no pertenece a un comercio');
      }

      localStorage.setItem('comercioToken', token);
      localStorage.setItem('comercioUser', JSON.stringify(userData));
      setUser(userData);

      // Obtener datos del comercio asociados al usuario
      const resComercio = await api.get('/comercios');
      const miComercio = resComercio.data.find(c => c.id_usuario === userData.id);
      
      if (miComercio) {
        localStorage.setItem('comercioData', JSON.stringify(miComercio));
        setComercio(miComercio);
      }

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || error.message || 'Error al iniciar sesión' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('comercioToken');
    localStorage.removeItem('comercioUser');
    localStorage.removeItem('comercioData');
    setUser(null);
    setComercio(null);
  };

  return (
    <AuthContext.Provider value={{ user, comercio, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
