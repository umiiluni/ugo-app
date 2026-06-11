import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import Navbar from '../components/Navbar';
import TablaPedidos from '../components/TablaPedidos';
import { DollarSign, ShoppingBag, Clock, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { comercio } = useContext(AuthContext);
  const [stats, setStats] = useState({ hoy: 0, ingresos: 0, pendientes: 0 });
  const [recientes, setRecientes] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, [comercio]);

  const fetchDashboardData = async () => {
    if (!comercio) return;
    try {
      const response = await api.get('/pedidos');
      const pedidosHoy = response.data.filter(p => 
        p.id_comercio === comercio.id && 
        new Date(p.createdAt).toDateString() === new Date().toDateString()
      );

      setStats({
        hoy: pedidosHoy.length,
        ingresos: pedidosHoy.reduce((acc, p) => acc + parseFloat(p.total), 0).toFixed(2),
        pendientes: pedidosHoy.filter(p => p.estado === 'pendiente').length
      });

      setRecientes(pedidosHoy.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data', error);
    }
  };

  const Card = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
      <div className={`p-3 rounded-lg ${color} text-white`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <header className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Bienvenido, {comercio?.nombre}</h2>
          <p className="text-gray-500">Resumen de actividad de hoy</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card title="Pedidos Hoy" value={stats.hoy} icon={ShoppingBag} color="bg-blue-500" />
          <Card title="Ingresos" value={`$${stats.ingresos}`} icon={DollarSign} color="bg-green-500" />
          <Card title="Pendientes" value={stats.pendientes} icon={Clock} color="bg-yellow-500" />
          <Card title="Crecimiento" value="+12%" icon={TrendingUp} color="bg-purple-500" />
        </div>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Pedidos Recientes</h3>
            <button className="text-orange-600 font-medium hover:underline">Ver todos</button>
          </div>
          <TablaPedidos pedidos={recientes} />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
