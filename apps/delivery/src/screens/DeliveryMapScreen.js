import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useTheme, Card, Text, Avatar, IconButton } from 'react-native-paper';
import * as Location from 'expo-location';
import { MapPin, Navigation } from 'lucide-react-native';
import api from '../services/api';

const { width, height } = Dimensions.get('window');

const DeliveryMapScreen = ({ navigation }) => {
  const theme = useTheme();
  const [region, setRegion] = useState(null);
  const [pedidos, setPedidos] = useState([]);
  const [selectedPedido, setSelectedPedido] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let location = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      });
      
      fetchNearbyOrders();
    })();
  }, []);

  const fetchNearbyOrders = async () => {
    try {
      const response = await api.get('/pedidos/asignados');
      setPedidos(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={region}
        showsUserLocation
        showsMyLocationButton
      >
        {pedidos.map((pedido) => (
          <Marker
            key={pedido.id}
            coordinate={{ latitude: parseFloat(pedido.lat), longitude: parseFloat(pedido.lng) }}
            onPress={() => setSelectedPedido(pedido)}
          >
            <View style={[styles.marker, { backgroundColor: theme.colors.primary }]}>
              <MapPin color="#fff" size={20} />
            </View>
          </Marker>
        ))}
      </MapView>

      {selectedPedido && (
        <View style={styles.cardContainer}>
          <Card style={styles.card}>
            <Card.Content style={styles.cardContent}>
              <View style={styles.cardInfo}>
                <Avatar.Icon size={40} icon="package-variant" style={{ backgroundColor: theme.colors.primary }} />
                <View style={styles.textContainer}>
                  <Text variant="titleMedium">Pedido #{selectedPedido.id.slice(0, 8)}</Text>
                  <Text variant="bodySmall" numberOfLines={1}>{selectedPedido.direccion_entrega}</Text>
                </View>
              </View>
              <IconButton 
                icon="chevron-right" 
                mode="contained" 
                onPress={() => navigation.navigate('PedidoDetail', { pedidoId: selectedPedido.id })} 
              />
            </Card.Content>
          </Card>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width, height },
  marker: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    elevation: 5,
  },
  cardContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  card: {
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textContainer: {
    marginLeft: 15,
    flex: 1,
  },
});

export default DeliveryMapScreen;
