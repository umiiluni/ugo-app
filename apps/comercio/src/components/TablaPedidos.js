import React from 'react';
import { Link } from 'react-router-dom';

const TablaPedidos = ({ pedidos }) => {
  const getStatusBadge = (status) => {
    const base = "px-3 py-1 rounded-full text-xs font-bold ";
    switch (status) {
      case 'pendiente': return base + "bg-yellow-100 text-yellow-700";
      case 'confirmado': return base + "bg-blue-100 text-blue-700";
      case 'en preparación': return base + "bg-purple-100 text-purple-700";
      case 'en camino': return base + "bg-orange-100 text-orange-700";
      case 'entregado': return base + "bg-green-100 text-green-700";
      default: return base + "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Pedido</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                #{pedido.id.split('-')[0]}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {pedido.cliente?.nombre || 'N/A'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${pedido.total}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={getStatusBadge(pedido.estado)}>
                  {pedido.estado.toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <Link to={`/pedidos/${pedido.id}`} className="text-orange-600 hover:text-orange-900">
                  Ver Detalles
                </Link>
              </td>
            </tr>
          ))}
          {pedidos.length === 0 && (
            <tr>
              <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                No hay pedidos para mostrar.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TablaPedidos;
