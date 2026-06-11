import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Vibration, Platform } from 'react-native';
import { Text, Button, Surface, IconButton, useTheme, Card, Badge, Avatar } from 'react-native-paper';
import { MotiView, AnimatePresence } from 'moti';
import { useDeliveryStore } from '../store/useStore';
import api from '../services/api';
import socket from '../services/socket';
import { startLocationTracking, stopLocationTracking } from '../services/location';
import NuevoPedidoModal from '../components/NuevoPedidoModal';
import { MapPin, Navigation, Package, DollarSign } from 'lucide-react-native';

const DeliveryDashboard = ({ navigation }) => {
  const theme = useTheme();
  const { user, isWorking, setWorking, activePedido, setActivePedido } = useDeliveryStore();
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [newOrder, setNewOrder] = useState(null);

  useEffect(() => {
    fetchPedidos();

    socket.on('newOrder', (order) => {
      setNewOrder(order);
      setShowNewOrderModal(true);
      Vibration.vibrate([500, 200, 500]);
      // Aquí podrías agregar sonido con expo-av
    });

    return () => {
      socket.off('newOrder');
    };
  }, []);

  const fetchPedidos = async () => {
    setLoading(true);
    try {
      const response = await api.get('/pedidos/asignados');
      setPedidos(response.data);
      
      // Si hay un pedido en curso, guardarlo en el store
      const active = response.data.find(p => ['aceptado', 'en_camino', 'en_comercio'].includes(p.estado));
      if (active) setActivePedido(active);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleJornada = async () => {
    try {
      if (!isWorking) {
        await startLocationTracking(user.id);
        setWorking(true);
      } else {
        await stopLocationTracking();
        setWorking(false);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const handleAcceptOrder = async (orderId) => {
    try {
      const response = await api.put(`/pedidos/${orderId}/estado`, { estado: 'aceptado' });
      setShowNewOrderModal(false);
      setActivePedido(response.data);
      fetchPedidos();
      navigation.navigate('PedidoDetail', { pedidoId: orderId });
    } catch (error) {
      alert('Error al aceptar el pedido');
    }
  };

  const renderPedidoItem = ({ item, index }) => (
    <MotiView
      from={{ opacity: 0, translateX: -20 }}
      animate={{ opacity: 1, translateX: 0 }}
      transition={{ type: 'timing', delay: index * 100 }}
    >
      <Card style={styles.orderCard} onPress={() => navigation.navigate('PedidoDetail', { pedidoId: item.id })}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <View>
              <Text variant="titleMedium" style={styles.orderId}>Pedido #{item.id.slice(0, 8)}</Text>
              <Text variant="bodySmall" style={styles.time}>Hoy, 12:45 PM</Text>
            </View>
            <Badge style={[styles.statusBadge, { backgroundColor: getStatusColor(item.estado) }]}>
              {item.estado.toUpperCase()}
            </Badge>
          </View>

          <View style={styles.divider} />

          <View style={styles.locationRow}>
            <MapPin size={18} color={theme.colors.primary} />
            <Text variant="bodyMedium" numberOfLines={1} style={styles.locationText}>
              {item.Comercio?.nombre}
            </Text>
          </View>

          <View style={styles.locationRow}>
            <Navigation size={18} color={theme.colors.secondary} />
            <Text variant="bodyMedium" numberOfLines={1} style={styles.locationText}>
              {item.direccion_entrega}
            </Text>
          </View>

          <View style={styles.footerRow}>
            <View style={styles.infoBox}>
              <Package size={16} color="#7f8c8d" />
              <Text variant="bodySmall" style={styles.infoLabel}>3 items</Text>
            </View>
            <View style={styles.infoBox}>
              <DollarSign size={16} color="#7f8c8d" />
              <Text variant="titleMedium" style={styles.price}>${item.total}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </MotiView>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'pendiente': return '#f1c40f';
      case 'aceptado': return '#3498db';
      case 'en_camino': return '#e67e22';
      case 'entregado': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  return (
    <View style={styles.container}>
      <Surface style={styles.header} elevation={2}>
        <View style={styles.headerTop}>
          <View>
            <Text variant="headlineSmall" style={styles.welcomeText}>¡Hola, {user?.nombre}!</Text>
            <Text variant="bodySmall" style={styles.dateText}>Miércoles, 3 de Junio</Text>
          </View>
          <Avatar.Image 
            size={50} 
            source={{ uri: 'https://i.pravatar.cc/150?u=ugo-delivery' }} 
          />
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text variant="titleLarge" style={styles.statValue}>12</Text>
            <Text variant="bodySmall" style={styles.statLabel}>Entregas</Text>
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.statItem}>
            <Text variant="titleLarge" style={[styles.statValue, { color: '#2ecc71' }]}>$4,250</Text>
            <Text variant="bodySmall" style={styles.statLabel}>Ganancia</Text>
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.statItem}>
            <Text variant="titleLarge" style={styles.statValue}>4.8</Text>
            <Text variant="bodySmall" style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        <Button 
          mode={isWorking ? "outlined" : "contained"} 
          onPress={toggleJornada}
          style={[styles.jornadaBtn, !isWorking && { backgroundColor: theme.colors.primary }]}
          icon={isWorking ? "pause" : "play"}
        >
          {isWorking ? "DETENER JORNADA" : "INICIAR JORNADA"}
        </Button>
      </Surface>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text variant="titleLarge" style={styles.sectionTitle}>Pedidos Asignados</Text>
          <IconButton icon="refresh" size={20} onPress={fetchPedidos} loading={loading} />
        </View>

        <FlatList
          data={pedidos}
          keyExtractor={item => item.id}
          renderItem={renderPedidoItem}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchPedidos} colors={[theme.colors.primary]} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Package size={64} color="#bdc3c7" />
              <Text variant="bodyLarge" style={styles.emptyText}>
                {isWorking ? "No tienes pedidos asignados" : "Inicia tu jornada para recibir pedidos"}
              </Text>
            </View>
          }
        />
      </View>

      <NuevoPedidoModal 
        visible={showNewOrderModal}
        pedido={newOrder}
        onAccept={() => handleAcceptOrder(newOrder.id)}
        onDecline={() => setShowNewOrderModal(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    fontWeight: 'bold',
  },
  dateText: {
    color: '#7f8c8d',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#7f8c8d',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#eee',
    height: '100%',
  },
  jornadaBtn: {
    borderRadius: 12,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontWeight: 'bold',
  },
  list: {
    paddingBottom: 20,
  },
  orderCard: {
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
  },
  cardContent: {
    padding: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderId: {
    fontWeight: 'bold',
  },
  time: {
    color: '#7f8c8d',
  },
  statusBadge: {
    paddingHorizontal: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f2f6',
    marginVertical: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    marginLeft: 10,
    color: '#2d3436',
    flex: 1,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f2f6',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoLabel: {
    marginLeft: 5,
    color: '#7f8c8d',
  },
  price: {
    marginLeft: 5,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    marginTop: 20,
    color: '#7f8c8d',
    textAlign: 'center',
    maxWidth: '80%',
  },
});

export default DeliveryDashboard;
