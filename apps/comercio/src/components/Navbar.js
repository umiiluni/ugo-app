import React from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';
import { useComercioStore } from '../store/useStore';

const Navbar = () => {
  const { user } = useComercioStore();

  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10">
      <div className="flex items-center md:hidden">
        <Menu className="w-6 h-6 text-gray-500 mr-4" />
        <h1 className="text-xl font-bold text-primary-600">ugo</h1>
      </div>

      <div className="hidden md:flex items-center bg-gray-50 rounded-xl px-4 py-2 w-96">
        <Search className="w-5 h-5 text-gray-400 mr-2" />
        <input 
          type="text" 
          placeholder="Buscar pedidos, productos..." 
          className="bg-transparent border-none focus:ring-0 text-sm w-full"
        />
      </div>

      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center pl-4 border-l border-gray-100">
          <div className="text-right mr-3 hidden sm:block">
            <p className="text-sm font-semibold text-gray-700">{user?.nombre || 'Comercio'}</p>
            <p className="text-xs text-gray-400">Administrador</p>
          </div>
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
            <User className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
