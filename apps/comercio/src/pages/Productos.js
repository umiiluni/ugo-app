import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';

const Productos = () => {
  const { comercio } = useContext(AuthContext);
  const [productos, setProductos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '', precio: '', descripcion: '', imagen_url: '', disponible: true
  });

  useEffect(() => {
    fetchProductos();
  }, [comercio]);

  const fetchProductos = async () => {
    if (!comercio) return;
    try {
      const res = await api.get(`/productos/comercio/${comercio.id}`);
      setProductos(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/productos/${editingProduct.id}`, formData);
      } else {
        await api.post('/productos', { ...formData, id_comercio: comercio.id });
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      setFormData({ nombre: '', precio: '', descripcion: '', imagen_url: '', disponible: true });
      fetchProductos();
    } catch (error) {
      alert('Error al guardar producto');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;
    try {
      await api.delete(`/productos/${id}`);
      fetchProductos();
    } catch (error) {
      alert('Error al eliminar');
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        nombre: product.nombre,
        precio: product.precio,
        descripcion: product.descripcion,
        imagen_url: product.imagen_url || '',
        disponible: product.disponible
      });
    } else {
      setEditingProduct(null);
      setFormData({ nombre: '', precio: '', descripcion: '', imagen_url: '', disponible: true });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="flex">
      <Navbar />
      <main className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Mis Productos</h2>
            <p className="text-gray-500">Gestiona tu catálogo de productos</p>
          </div>
          <button 
            onClick={() => openModal()}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-orange-700 transition"
          >
            <Plus size={20} />
            <span>Nuevo Producto</span>
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map((prod) => (
            <div key={prod.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
              <div className="h-48 bg-gray-200 relative">
                {prod.imagen_url ? (
                  <img src={prod.imagen_url} alt={prod.nombre} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">Sin Imagen</div>
                )}
                {!prod.disponible && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-bold uppercase tracking-widest">Agotado</div>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg">{prod.nombre}</h4>
                  <span className="text-orange-600 font-bold text-xl">${prod.precio}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{prod.descripcion}</p>
                <div className="flex justify-end space-x-2">
                  <button onClick={() => openModal(prod)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(prod.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"><Trash2 size={18} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">{editingProduct ? 'Editar' : 'Nuevo'} Producto</h3>
                <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-4">
                <input 
                  type="text" placeholder="Nombre" required 
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})}
                />
                <input 
                  type="number" step="0.01" placeholder="Precio" required 
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  value={formData.precio} onChange={e => setFormData({...formData, precio: e.target.value})}
                />
                <textarea 
                  placeholder="Descripción" rows="3"
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})}
                ></textarea>
                <input 
                  type="url" placeholder="URL de Imagen"
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                  value={formData.imagen_url} onChange={e => setFormData({...formData, imagen_url: e.target.value})}
                />
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="checkbox" checked={formData.disponible} 
                    onChange={e => setFormData({...formData, disponible: e.target.checked})}
                  />
                  <span>Disponible para la venta</span>
                </label>
                <button 
                  type="submit"
                  className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-orange-700 transition"
                >
                  <Save size={20} />
                  <span>{editingProduct ? 'Actualizar' : 'Crear'} Producto</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Productos;
