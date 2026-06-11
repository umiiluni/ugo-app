import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Linking, Platform, Alert } from 'react-native';
import { Text, Button, Card, Divider, List, useTheme, ActivityIndicator, Surface } from 'react-native-paper';
import { MotiView } from 'moti';
import { MapPin, Phone, Navigation, Package, CheckCircle, Clock } from 'lucide-react-native';
import api from '../services/api';
import socket from '../services/socket';

const PedidoDetailScreen = ({ route, navigation }) => {
  const { pedidoId } = route.params;
  const theme = useTheme();
  const [pedido, setPedido] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPedido();
  }, []);

  const fetchPedido = async () => {
    try {
      const response = await api.get(`/pedidos/${pedidoId}`);
      setPedido(response.data);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo cargar el detalle del pedido');
    } finally {
      setLoading(false);
    }
  };

  const updateEstado = async (nuevoEstado) => {
    try {
      const response = await api.put(`/pedidos/${pedidoId}/estado`, { estado: nuevoEstado });
      setPedido(response.data);
      
      // Notificar al cliente vía socket
      socket.emit('orderStatusUpdate', { pedidoId, estado: nuevoEstado });

      if (nuevoEstado === 'entregado') {
        Alert.alert('¡Éxito!', 'Pedido entregado correctamente', [
          { text: 'Volver al Dashboard', onPress: () => navigation.navigate('Dashboard') }
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el estado');
    }
  };

  const openInMaps = (lat, lng, label) => {
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${lat},${lng}`;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`
    });
    Linking.openURL(url);
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!pedido) return null;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={styles.cardContainer}
        >
          <Surface style={styles.statusBanner} elevation={1}>
            <Clock size={20} color={theme.colors.primary} />
            <Text style={styles.statusText}>Estado actual: {pedido.estado.toUpperCase()}</Text>
          </Surface>

          {/* Comercio Info */}
          <Card style={styles.card}>
            <Card.Title 
              title="Punto de Retiro" 
              subtitle={pedido.Comercio?.nombre}
              left={(props) => <Avatar.Icon {...props} icon="store" style={{ backgroundColor: theme.colors.primary }} />}
            />
            <Card.Content>
              <View style={styles.infoRow}>
                <MapPin size={20} color="#7f8c8d" />
                <Text style={styles.addressText}>{pedido.Comercio?.direccion}</Text>
              </View>
              <View style={styles.actionsRow}>
                <Button 
                  mode="outlined" 
                  onPress={() => Linking.openURL(`tel:${pedido.Comercio?.telefono}`)}
                  icon="phone"
                  style={styles.actionBtn}
                >
                  Llamar
                </Button>
                <Button 
                  mode="contained" 
                  onPress={() => navigation.navigate('MapaRuta', { 
                    destLat: pedido.Comercio?.lat, 
                    destLng: pedido.Comercio?.lng,
                    label: pedido.Comercio?.nombre 
                  })}
                  icon="navigation"
                  style={styles.actionBtn}
                >
                  Ir al local
                </Button>
              </View>
            </Card.Content>
          </Card>

          {/* Cliente Info */}
          <Card style={styles.card}>
            <Card.Title 
              title="Punto de Entrega" 
              subtitle={pedido.Usuario?.nombre || 'Cliente'}
              left={(props) => <Avatar.Icon {...props} icon="account" style={{ backgroundColor: theme.colors.secondary }} />}
            />
            <Card.Content>
              <View style={styles.infoRow}>
                <MapPin size={20} color="#7f8c8d" />
                <Text style={styles.addressText}>{pedido.direccion_entrega}</Text>
              </View>
              <View style={styles.actionsRow}>
                <Button 
                  mode="outlined" 
                  onPress={() => Linking.openURL(`tel:${pedido.Usuario?.telefono}`)}
                  icon="phone"
                  style={styles.actionBtn}
                >
                  Llamar
                </Button>
                <Button 
                  mode="contained" 
                  onPress={() => navigation.navigate('MapaRuta', { 
                    destLat: pedido.lat, 
                    destLng: pedido.lng,
                    label: 'Cliente' 
                  })}
                  icon="navigation"
                  style={[styles.actionBtn, { backgroundColor: theme.colors.secondary }]}
                >
                  Ir al cliente
                </Button>
              </View>
            </Card.Content>
          </Card>

          {/* Productos */}
          <Card style={styles.card}>
            <Card.Title title="Productos" />
            <Card.Content>
              {pedido.Productos?.map((prod, idx) => (
                <View key={idx}>
                  <List.Item
                    title={prod.nombre}
                    description={`Cantidad: ${prod.PedidoProducto?.cantidad || 1}`}
                    right={() => <Text variant="titleMedium">${prod.precio}</Text>}
                  />
                  {idx < pedido.Productos.length - 1 && <Divider />}
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text variant="titleLarge">Total</Text>
                <Text variant="titleLarge" style={styles.totalPrice}>${pedido.total}</Text>
              </View>
            </Card.Content>
          </Card>
        </MotiView>
      </ScrollView>

      {/* Botones de Estado */}
      <Surface style={styles.footer} elevation={5}>
        {pedido.estado === 'aceptado' && (
          <Button 
            mode="contained" 
            onPress={() => updateEstado('en_comercio')}
            style={styles.mainActionBtn}
            contentStyle={styles.mainActionContent}
          >
            LLEGUÉ AL COMERCIO
          </Button>
        )}
        {pedido.estado === 'en_comercio' && (
          <Button 
            mode="contained" 
            onPress={() => updateEstado('en_camino')}
            style={styles.mainActionBtn}
            contentStyle={styles.mainActionContent}
          >
            PEDIDO RETIRADO
          </Button>
        )}
        {pedido.estado === 'en_camino' && (
          <Button 
            mode="contained" 
            onPress={() => updateEstado('entregado')}
            style={[styles.mainActionBtn, { backgroundColor: theme.colors.secondary }]}
            contentStyle={styles.mainActionContent}
          >
            ENTREGADO
          </Button>
        )}
      </Surface>
    </View>
  );
};

// Componente Avatar simple si no está disponible
const Avatar = {
  Icon: ({ icon, style, size = 40 }) => (
    <View style={[{ width: size, height: size, borderRadius: size/2, justifyContent: 'center', alignItems: 'center' }, style]}>
      <List.Icon icon={icon} color="#fff" />
    </View>
  )
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scroll: { paddingBottom: 100 },
  cardContainer: { padding: 15 },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
  },
  statusText: {
    marginLeft: 10,
    fontWeight: 'bold',
    color: '#2d3436',
  },
  card: {
    marginBottom: 15,
    borderRadius: 15,
    backgroundColor: '#fff',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  addressText: {
    marginLeft: 10,
    color: '#636e72',
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalPrice: {
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  mainActionBtn: {
    borderRadius: 12,
  },
  mainActionContent: {
    paddingVertical: 10,
  },
});

export default PedidoDetailScreen;
