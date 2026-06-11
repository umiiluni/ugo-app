import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useDeliveryStore = create()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isWorking: false,
      activePedido: null,
      
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setWorking: (isWorking) => set({ isWorking }),
      setActivePedido: (activePedido) => set({ activePedido }),
      
      logout: () => set({ 
        user: null, 
        token: null, 
        isWorking: false, 
        activePedido: null 
      }),
    }),
    {
      name: 'ugo-delivery-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
