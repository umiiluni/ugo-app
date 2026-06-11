import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const ConfirmarPedidoScreen = ({ navigation }) => {
  const { cart, clearCart } = useContext(AuthContext);
  const [direccion, setDireccion] = useState('');
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      let loc = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    })();
  }, []);

  const total = cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0);

  const handleConfirmar = async () => {
    if (!direccion || !location) return Alert.alert('Error', 'Proporciona una dirección y ubicación');
    
    setLoading(true);
    try {
      const response = await api.post('/pedidos', {
        id_comercio: cart[0].id_comercio,
        direccion_entrega: direccion,
        ubicacion_destino: {
          type: 'Point',
          coordinates: [location.longitude, location.latitude]
        },
        items: cart.map(i => ({ id_producto: i.id, cantidad: i.quantity })),
        total
      });

      Alert.alert('¡Éxito!', 'Pedido realizado correctamente');
      clearCart();
      navigation.navigate('OrderTracking', { pedidoId: response.data.id });
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo procesar el pedido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Confirmar Entrega</Text>
      
      <View style={styles.mapContainer}>
        {location && (
          <MapView
            style={styles.map}
            initialRegion={{
              ...location,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            }}
            onPress={(e) => setLocation(e.nativeEvent.coordinate)}
          >
            <Marker coordinate={location} draggable />
          </MapView>
        )}
      </View>
      <Text style={styles.hint}>Mueve el marcador o toca el mapa para precisar tu ubicación</Text>

      <TextInput
        style={styles.input}
        placeholder="Escribe tu dirección exacta (ej: Calle Falsa 123, Depto 4B)"
        value={direccion}
        onChangeText={setDireccion}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Resumen del Pedido</Text>
        <Text>Productos: {cart.length}</Text>
        <Text style={styles.totalText}>Total a pagar: ${total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity 
        style={[styles.btn, loading && styles.btnDisabled]} 
        onPress={handleConfirmar}
        disabled={loading}
      >
        <Text style={styles.btnText}>{loading ? 'Procesando...' : 'Confirmar Pedido'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  mapContainer: { height: 250, borderRadius: 15, overflow: 'hidden', marginBottom: 10 },
  map: { ...StyleSheet.absoluteFillObject },
  hint: { fontSize: 12, color: '#666', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 10, marginBottom: 20 },
  summary: { padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10, marginBottom: 20 },
  summaryTitle: { fontWeight: 'bold', marginBottom: 5 },
  totalText: { fontSize: 18, fontWeight: 'bold', color: '#e67e22', marginTop: 5 },
  btn: { backgroundColor: '#e67e22', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#ccc' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default ConfirmarPedidoScreen;
