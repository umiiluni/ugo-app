import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { ArrowLeft, User, MapPin, Phone, Clock } from 'lucide-react';

const PedidoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPedido();
  }, [id]);

  const fetchPedido = async () => {
    try {
      const response = await api.get(`/pedidos/${id}`);
      setPedido(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (nuevoEstado) => {
    try {
      await api.patch(`/pedidos/${id}/status`, { estado: nuevoEstado });
      setPedido({ ...pedido, estado: nuevoEstado });
    } catch (error) {
      alert('Error al actualizar estado');
    }
  };

  if (loading) return <div className="ml-64 p-8">Cargando...</div>;
  if (!pedido) return <div className="ml-64 p-8">Pedido no encontrado</div>;

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <button onClick={() => navigate(-1)} className="flex items-center text-orange-600 mb-6 hover:underline">
          <ArrowLeft size={20} className="mr-2" /> Volver a pedidos
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Productos</h3>
              <div className="space-y-4">
                {pedido.DetallePedidos?.map((item) => (
                  <div key={item.id} className="flex justify-between items-center border-b pb-4">
                    <div className="flex items-center">
                      <div className="bg-orange-100 text-orange-600 font-bold w-8 h-8 rounded flex items-center justify-center mr-4">
                        {item.cantidad}
                      </div>
                      <div>
                        <p className="font-medium">{item.Producto?.nombre}</p>
                        <p className="text-sm text-gray-500">${item.Producto?.precio} c/u</p>
                      </div>
                    </div>
                    <p className="font-bold">${(item.cantidad * item.Producto?.precio).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-between items-center pt-4 border-t border-gray-200">
                <p className="text-lg font-bold">Total</p>
                <p className="text-2xl font-bold text-orange-600">${pedido.total}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Estado del Pedido</h3>
              <div className="flex flex-wrap gap-3">
                {['pendiente', 'confirmado', 'en preparación', 'en camino', 'entregado'].map((estado) => (
                  <button
                    key={estado}
                    onClick={() => updateStatus(estado)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      pedido.estado === estado 
                      ? 'bg-orange-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {estado.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Información del Cliente</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-600">
                  <User size={20} />
                  <span>{pedido.cliente?.nombre}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <Phone size={20} />
                  <span>{pedido.cliente?.telefono || 'No proporcionado'}</span>
                </div>
                <div className="flex items-start space-x-3 text-gray-600">
                  <MapPin size={20} className="mt-1" />
                  <span>{pedido.direccion_entrega}</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Repartidor</h3>
              {pedido.delivery ? (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">
                    {pedido.delivery.nombre.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{pedido.delivery.nombre}</p>
                    <p className="text-sm text-gray-500">{pedido.delivery.telefono}</p>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => navigate(`/pedidos/${id}/asignar`)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Asignar Repartidor
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PedidoDetail;
