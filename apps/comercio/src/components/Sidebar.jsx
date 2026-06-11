import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Truck, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react';
import { useComercioStore } from '../store/useStore';

const Sidebar = () => {
  const { logout } = useComercioStore();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Pedidos', icon: ShoppingBag, path: '/pedidos' },
    { name: 'Productos', icon: Package, path: '/productos' },
    { name: 'Deliveries', icon: Truck, path: '/deliveries' },
    { name: 'Ventas', icon: BarChart3, path: '/ventas' },
    { name: 'Configuración', icon: Settings, path: '/configuracion' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200">
      <div className="flex items-center justify-center h-20 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-primary-600">ugo <span className="text-gray-400 text-sm font-normal">Comercio</span></h1>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-primary-50 text-primary-600 font-semibold shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}
                `}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-red-500 rounded-xl hover:bg-red-50 transition-colors duration-200"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
