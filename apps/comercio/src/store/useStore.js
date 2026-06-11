import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useComercioStore = create()(
  persist(
    (set) => ({
      user: null,
      token: null,
      comercio: null,
      
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setComercio: (comercio) => set({ comercio }),
      
      logout: () => {
        set({ user: null, token: null, comercio: null });
        localStorage.removeItem('ugo-comercio-storage');
      },
    }),
    {
      name: 'ugo-comercio-storage',
    }
  )
);
