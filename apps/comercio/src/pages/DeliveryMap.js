import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import useSocket from '../hooks/useSocket';
import Navbar from '../components/Navbar';
import MapaDeliveries from '../components/MapaDeliveries';

const DeliveryMap = () => {
  const { user, comercio } = useContext(AuthContext);
  const [deliveries, setDeliveries] = useState([]);

  const handleSocketEvent = useCallback((event, data) => {
    if (event === 'locationChanged') {
      setDeliveries(prev => {
        const index = prev.findIndex(d => d.id_delivery === data.id_delivery);
        if (index !== -1) {
          const updated = [...prev];
          updated[index] = { ...updated[index], ...data, ultima_actualizacion: new Date() };
          return updated;
        }
        return [...prev, { ...data, ultima_actualizacion: new Date() }];
      });
    }
  }, []);

  useSocket(user?.id, handleSocketEvent);

  useEffect(() => {
    fetchActiveDeliveries();
  }, []);

  const fetchActiveDeliveries = async () => {
    try {
      const response = await api.get('/pedidos/nearest'); // Usamos este para obtener todos por ahora
      setDeliveries(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const center = comercio?.ubicacion_geografica?.coordinates 
    ? [comercio.ubicacion_geografica.coordinates[1], comercio.ubicacion_geografica.coordinates[0]]
    : [-12.046374, -77.042793];

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <header className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Mapa de Deliveries</h2>
          <p className="text-gray-500">Monitorea la ubicación de los repartidores activos</p>
        </header>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <MapaDeliveries deliveries={deliveries} center={center} />
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <p className="text-green-700 font-bold text-xl">{deliveries.length}</p>
              <p className="text-green-600 text-sm">Repartidores activos</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-blue-700 font-bold text-xl">{deliveries.filter(d => d.id_pedido).length}</p>
              <p className="text-blue-600 text-sm">En entrega</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
              <p className="text-yellow-700 font-bold text-xl">{deliveries.filter(d => !d.id_pedido).length}</p>
              <p className="text-yellow-600 text-sm">Disponibles</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DeliveryMap;
