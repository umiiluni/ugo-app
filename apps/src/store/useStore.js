import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'ugo-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export const useCartStore = create((set, get) => ({
  items: [],
  id_comercio: null,
  
  addItem: (product, comercioId) => {
    const { items, id_comercio } = get();
    
    // Si es de un comercio diferente, preguntar o limpiar (aquí limpiamos por simplicidad)
    if (id_comercio && id_comercio !== comercioId) {
      set({ items: [{ ...product, quantity: 1 }], id_comercio: comercioId });
      return;
    }

    const existingItem = items.find((item) => item.id === product.id);
    if (existingItem) {
      set({
        items: items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      });
    } else {
      set({ items: [...items, { ...product, quantity: 1 }], id_comercio: comercioId });
    }
  },

  removeItem: (productId) => {
    const { items } = get();
    const existingItem = items.find((item) => item.id === productId);
    
    if (existingItem.quantity > 1) {
      set({
        items: items.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        ),
      });
    } else {
      const newItems = items.filter((item) => item.id !== productId);
      set({ 
        items: newItems, 
        id_comercio: newItems.length === 0 ? null : get().id_comercio 
      });
    }
  },

  clearCart: () => set({ items: [], id_comercio: null }),

  getTotal: () => {
    return get().items.reduce((total, item) => total + item.precio * item.quantity, 0);
  },
}));
