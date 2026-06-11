import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Search, ShoppingBag, User, Bell } from 'lucide-react-native';

// Screens (Placeholder for now, will be created next)
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CarritoScreen from '../screens/CarritoScreen';
import PerfilScreen from '../screens/PerfilScreen';
import NotificacionesScreen from '../screens/NotificacionesScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import ComercioDetailScreen from '../screens/ComercioDetailScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrderTrackingScreen from '../screens/OrderTrackingScreen';
import HistorialScreen from '../screens/HistorialScreen';

import { useAuthStore } from '../store/useStore';
import { theme } from '../theme/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.placeholder,
      headerShown: false,
      tabBarStyle: { height: 60, paddingBottom: 10 },
    }}
  >
    <Tab.Screen 
      name="Inicio" 
      component={HomeScreen} 
      options={{ tabBarIcon: ({ color }) => <Home color={color} size={24} /> }} 
    />
    <Tab.Screen 
      name="Buscar" 
      component={SearchScreen} 
      options={{ tabBarIcon: ({ color }) => <Search color={color} size={24} /> }} 
    />
    <Tab.Screen 
      name="Carrito" 
      component={CarritoScreen} 
      options={{ tabBarIcon: ({ color }) => <ShoppingBag color={color} size={24} /> }} 
    />
    <Tab.Screen 
      name="Notificaciones" 
      component={NotificacionesScreen} 
      options={{ tabBarIcon: ({ color }) => <Bell color={color} size={24} /> }} 
    />
    <Tab.Screen 
      name="Perfil" 
      component={PerfilScreen} 
      options={{ tabBarIcon: ({ color }) => <User color={color} size={24} /> }} 
    />
  </Tab.Navigator>
);

export const RootNavigator = () => {
  const { token } = useAuthStore();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!token ? (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="ComercioDetail" component={ComercioDetailScreen} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
          <Stack.Screen name="Historial" component={HistorialScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};
