import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';

const AsignarDelivery = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNearestDeliveries();
  }, []);

  const fetchNearestDeliveries = async () => {
    try {
      const response = await api.get('/pedidos/nearest');
      setDeliveries(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAsignar = async (deliveryId) => {
    try {
      await api.post('/pedidos/assign', {
        id_pedido: id,
        id_delivery: deliveryId
      });
      alert('Repartidor asignado correctamente');
      navigate(`/pedidos/${id}`);
    } catch (error) {
      alert('Error al asignar repartidor');
    }
  };

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <button onClick={() => navigate(-1)} className="flex items-center text-orange-600 mb-6 hover:underline">
          <ArrowLeft size={20} className="mr-2" /> Volver al detalle
        </button>

        <h2 className="text-3xl font-bold text-gray-800 mb-2">Asignar Repartidor</h2>
        <p className="text-gray-500 mb-8">Selecciona el repartidor más cercano para el pedido #{id.split('-')[0]}</p>

        {loading ? (
          <div>Cargando repartidores...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliveries.map((delivery) => (
              <div key={delivery.id_delivery} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
                    <Navigation size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{delivery.User?.nombre || 'Repartidor'}</h4>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                      <MapPin size={14} className="mr-1" />
                      <span>{delivery.distancia ? `${(delivery.distancia / 1000).toFixed(2)} km` : 'Cerca de ti'}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleAsignar(delivery.id_delivery)}
                  className="bg-orange-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-700 transition"
                >
                  Asignar
                </button>
              </div>
            ))}
            {deliveries.length === 0 && (
              <div className="col-span-full bg-yellow-50 text-yellow-700 p-6 rounded-xl text-center border border-yellow-100">
                No hay repartidores disponibles en este momento.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AsignarDelivery;
