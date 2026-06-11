import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import useSocket from '../hooks/useSocket';
import Navbar from '../components/Navbar';
import TablaPedidos from '../components/TablaPedidos';

const Pedidos = () => {
  const { user, comercio } = useContext(AuthContext);
  const [pedidos, setPedidos] = useState([]);
  const [filtro, setFiltro] = useState('todos');

  const handleSocketEvent = useCallback((event, data) => {
    if (event === 'newOrder' && data.id_comercio === comercio?.id) {
      setPedidos(prev => [data, ...prev]);
      new Audio('https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3').play();
    }
    if (event === 'statusUpdate') {
      setPedidos(prev => prev.map(p => p.id === data.pedidoId ? { ...p, estado: data.status } : p));
    }
  }, [comercio]);

  useSocket(user?.id, handleSocketEvent);

  useEffect(() => {
    fetchPedidos();
  }, [comercio]);

  const fetchPedidos = async () => {
    if (!comercio) return;
    try {
      const response = await api.get('/pedidos');
      setPedidos(response.data.filter(p => p.id_comercio === comercio.id));
    } catch (error) {
      console.error(error);
    }
  };

  const pedidosFiltrados = filtro === 'todos' 
    ? pedidos 
    : pedidos.filter(p => p.estado === filtro);

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Gestión de Pedidos</h2>
            <p className="text-gray-500">Administra tus pedidos en tiempo real</p>
          </div>
          
          <select 
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-orange-500"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          >
            <option value="todos">Todos los estados</option>
            <option value="pendiente">Pendientes</option>
            <option value="confirmado">Confirmados</option>
            <option value="en preparación">En preparación</option>
            <option value="en camino">En camino</option>
            <option value="entregado">Entregados</option>
          </select>
        </header>

        <TablaPedidos pedidos={pedidosFiltrados} />
      </main>
    </div>
  );
};

export default Pedidos;
