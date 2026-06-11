import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { Home, Map, History, User } from 'lucide-react-native';

// Store
import { useDeliveryStore } from './src/store/useStore';

// Screens
import DeliveryLoginScreen from './src/screens/DeliveryLoginScreen';
import DeliveryDashboard from './src/screens/DeliveryDashboard';
import DeliveryMapScreen from './src/screens/DeliveryMapScreen';
import PedidoDetailScreen from './src/screens/PedidoDetailScreen';
import PerfilDeliveryScreen from './src/screens/PerfilDeliveryScreen';
import HistorialEntregasScreen from './src/screens/HistorialEntregasScreen';
import MapaRutaScreen from './src/screens/MapaRutaScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#e67e22',
    secondary: '#2ecc71',
    tertiary: '#3498db',
  },
};

const DashboardStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen 
      name="Dashboard" 
      component={DeliveryDashboard} 
      options={{ title: 'Mi Jornada', headerTransparent: true, headerTitle: '' }} 
    />
    <Stack.Screen 
      name="PedidoDetail" 
      component={PedidoDetailScreen} 
      options={{ title: 'Detalle del Pedido' }} 
    />
    <Stack.Screen 
      name="MapaRuta" 
      component={MapaRutaScreen} 
      options={{ title: 'Ruta de Entrega' }} 
    />
  </Stack.Navigator>
);

const MainTabs = () => (
  <Tab.Navigator 
    screenOptions={{ 
      tabBarActiveTintColor: '#e67e22',
      tabBarInactiveTintColor: '#95a5a6',
      tabBarStyle: {
        height: 60,
        paddingBottom: 10,
        paddingTop: 5,
      }
    }}
  >
    <Tab.Screen 
      name="Home" 
      component={DashboardStack} 
      options={{ 
        headerShown: false,
        tabBarIcon: ({ color, size }) => <Home color={color} size={size} />
      }} 
    />
    <Tab.Screen 
      name="Mapa" 
      component={DeliveryMapScreen} 
      options={{ 
        title: 'Mapa de Pedidos',
        tabBarIcon: ({ color, size }) => <Map color={color} size={size} />
      }} 
    />
    <Tab.Screen 
      name="Historial" 
      component={HistorialEntregasScreen} 
      options={{ 
        title: 'Ganancias',
        tabBarIcon: ({ color, size }) => <History color={color} size={size} />
      }} 
    />
    <Tab.Screen 
      name="Perfil" 
      component={PerfilDeliveryScreen} 
      options={{ 
        title: 'Mi Perfil',
        tabBarIcon: ({ color, size }) => <User color={color} size={size} />
      }} 
    />
  </Tab.Navigator>
);

export default function App() {
  const { user } = useDeliveryStore();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
              <Stack.Screen name="Login" component={DeliveryLoginScreen} />
            ) : (
              <Stack.Screen name="Main" component={MainTabs} />
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
