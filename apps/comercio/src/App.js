import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useComercioStore } from './store/useStore';

// Layout
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Pedidos from './pages/Pedidos';
import Productos from './pages/Productos';
import DeliveryMap from './pages/DeliveryMap';
import Ventas from './pages/Ventas';
import Configuracion from './pages/Configuracion';

const PrivateRoute = ({ children }) => {
  const { token } = useComercioStore();
  return token ? children : <Navigate to="/login" />;
};

function App() {
  const { token } = useComercioStore();

  return (
    <Router>
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        {token && <Sidebar />}
        
        <div className="flex-1 flex flex-col overflow-hidden">
          {token && <Navbar />}
          
          <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6">
            <Routes>
              <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
              
              <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/pedidos" element={<PrivateRoute><Pedidos /></PrivateRoute>} />
              <Route path="/productos" element={<PrivateRoute><Productos /></PrivateRoute>} />
              <Route path="/deliveries" element={<PrivateRoute><DeliveryMap /></PrivateRoute>} />
              <Route path="/ventas" element={<PrivateRoute><Ventas /></PrivateRoute>} />
              <Route path="/configuracion" element={<PrivateRoute><Configuracion /></PrivateRoute>} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
