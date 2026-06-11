import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { IconButton, Card, ProgressBar } from 'react-native-paper';
import { ChevronLeft, Phone, MessageSquare, MapPin, Bike } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import api from '../services/api';
import socket from '../services/socket';

const { width, height } = Dimensions.get('window');

const OrderTrackingScreen = ({ route, navigation }) => {
  const { pedidoId } = route.params;
  const [pedido, setPedido] = useState(null);
  const [deliveryLocation, setDeliveryLocation] = useState(null);
  const [status, setStatus] = useState('pendiente');

  useEffect(() => {
    fetchPedido();
    
    socket.connect();
    socket.emit('join', pedidoId);

    socket.on('delivery-location', (data) => {
      setDeliveryLocation({
        latitude: data.lat,
        longitude: data.lng,
      });
    });

    socket.on('status-update', (data) => {
      if (data.pedidoId === pedidoId) {
        setStatus(data.status);
      }
    });

    return () => {
      socket.off('delivery-location');
      socket.off('status-update');
      socket.disconnect();
    };
  }, [pedidoId]);

  const fetchPedido = async () => {
    try {
      const response = await api.get(`/pedidos/${pedidoId}`);
      setPedido(response.data);
      setStatus(response.data.estado);
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusStep = () => {
    switch (status) {
      case 'pendiente': return 0.2;
      case 'confirmado': return 0.4;
      case 'en preparación': return 0.6;
      case 'en camino': return 0.8;
      case 'entregado': return 1.0;
      default: return 0.1;
    }
  };

  if (!pedido) return null;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: pedido.ubicacion_destino.coordinates[1],
          longitude: pedido.ubicacion_destino.coordinates[0],
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker 
          coordinate={{ 
            latitude: pedido.ubicacion_destino.coordinates[1], 
            longitude: pedido.ubicacion_destino.coordinates[0] 
          }} 
          title="Mi Casa"
        >
          <View style={styles.markerContainer}>
            <MapPin size={24} color={theme.colors.primary} fill="#fff" />
          </View>
        </Marker>

        {deliveryLocation && (
          <Marker coordinate={deliveryLocation}>
            <View style={[styles.markerContainer, { backgroundColor: theme.colors.secondary }]}>
              <Bike size={20} color="#fff" />
            </View>
          </Marker>
        )}
      </MapView>

      <View style={styles.header}>
        <IconButton icon="chevron-left" size={24} onPress={() => navigation.navigate('Inicio')} containerColor="#fff" />
      </View>

      <Card style={styles.statusCard}>
        <View style={styles.cardContent}>
          <Text style={styles.statusTitle}>
            {status === 'en camino' ? 'Tu pedido está en camino' : 'Estamos preparando tu pedido'}
          </Text>
          <ProgressBar progress={getStatusStep()} color={theme.colors.primary} style={styles.progress} />
          
          <View style={styles.deliveryInfo}>
            <View style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>P</Text>
              </View>
              <View style={styles.infoText}>
                <Text style={styles.deliveryName}>Pedro Repartidor</Text>
                <Text style={styles.deliveryStatus}>Tu Ugo de confianza</Text>
              </View>
            </View>
            <View style={styles.row}>
              <IconButton icon="phone" mode="contained-tonal" iconColor={theme.colors.primary} />
              <IconButton icon="message" mode="contained-tonal" iconColor={theme.colors.primary} />
            </View>
          </View>
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width, height: height * 0.7 },
  header: { position: 'absolute', top: 50, left: 20 },
  statusCard: { position: 'absolute', bottom: 0, width: '100%', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: spacing.l, backgroundColor: '#fff', elevation: 10 },
  cardContent: { paddingBottom: 20 },
  statusTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: spacing.m },
  progress: { height: 8, borderRadius: 4, marginBottom: spacing.l },
  deliveryInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  infoText: { marginLeft: spacing.m },
  deliveryName: { fontSize: 16, fontWeight: 'bold' },
  deliveryStatus: { fontSize: 13, color: theme.colors.placeholder },
  markerContainer: { padding: 4, borderRadius: 20, backgroundColor: '#fff', elevation: 5 },
});

export default OrderTrackingScreen;
