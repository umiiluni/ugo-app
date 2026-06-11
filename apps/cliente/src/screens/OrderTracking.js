import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import socket from '../services/socket';

const OrderTracking = ({ route }) => {
  const { pedidoId, comercioUbicacion, destinoUbicacion } = route.params;
  const [deliveryLocation, setDeliveryLocation] = useState(null);

  useEffect(() => {
    socket.connect();
    socket.emit('trackOrder', pedidoId);

    socket.on('locationChanged', (location) => {
      setDeliveryLocation(location);
    });

    return () => {
      socket.off('locationChanged');
      socket.disconnect();
    };
  }, [pedidoId]);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: comercioUbicacion.lat,
          longitude: comercioUbicacion.lng,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Marcador del Comercio */}
        <Marker
          coordinate={{ latitude: comercioUbicacion.lat, longitude: comercioUbicacion.lng }}
          title="Comercio"
          pinColor="blue"
        />

        {/* Marcador del Destino (Cliente) */}
        <Marker
          coordinate={{ latitude: destinoUbicacion.lat, longitude: destinoUbicacion.lng }}
          title="Mi Casa"
          pinColor="red"
        />

        {/* Marcador del Delivery */}
        {deliveryLocation && (
          <Marker
            coordinate={{ latitude: deliveryLocation.lat, longitude: deliveryLocation.lng }}
            title="Delivery en camino"
            pinColor="green"
          />
        )}
      </MapView>
      <View style={styles.statusPanel}>
        <Text style={styles.statusText}>Siguiendo tu pedido...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject },
  map: { ...StyleSheet.absoluteFillObject },
  statusPanel: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    elevation: 5
  },
  statusText: { fontSize: 16, fontWeight: 'bold', textAlign: 'center' }
});

export default OrderTracking;
