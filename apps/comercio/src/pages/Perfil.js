import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { User, Mail, Phone, MapPin, Store } from 'lucide-react';

const Perfil = () => {
  const { user, comercio } = useContext(AuthContext);

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Mi Perfil</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Información del Usuario */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <User className="mr-2 text-orange-600" /> Datos del Administrador
            </h3>
            <div className="space-y-6">
              <div>
                <label className="text-sm text-gray-500 block">Nombre Completo</label>
                <p className="text-lg font-medium">{user?.nombre}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block">Correo Electrónico</label>
                <div className="flex items-center space-x-2">
                  <Mail size={16} className="text-gray-400" />
                  <p className="text-lg font-medium">{user?.email}</p>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-500 block">Teléfono</label>
                <div className="flex items-center space-x-2">
                  <Phone size={16} className="text-gray-400" />
                  <p className="text-lg font-medium">{user?.telefono || 'No registrado'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Información del Comercio */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <Store className="mr-2 text-orange-600" /> Información del Local
            </h3>
            <div className="space-y-6">
              <div>
                <label className="text-sm text-gray-500 block">Nombre del Comercio</label>
                <p className="text-lg font-medium">{comercio?.nombre}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500 block">Dirección Física</label>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-gray-400" />
                  <p className="text-lg font-medium">{comercio?.direccion}</p>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-500 block">Estado de Operación</label>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mt-2">
                  Abierto y Operativo
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Perfil;
