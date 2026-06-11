import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const MapaDelivery = ({ deliveryLocation, comercioLocation, destinationLocation }) => {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: comercioLocation.lat,
          longitude: comercioLocation.lng,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={{ latitude: comercioLocation.lat, longitude: comercioLocation.lng }}
          title="Comercio"
          pinColor="blue"
        />
        
        <Marker
          coordinate={{ latitude: destinationLocation.lat, longitude: destinationLocation.lng }}
          title="Destino"
          pinColor="red"
        />

        {deliveryLocation && (
          <Marker
            coordinate={{ latitude: deliveryLocation.lat, longitude: deliveryLocation.lng }}
            title="Repartidor"
            pinColor="green"
          />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { height: 300, width: '100%', borderRadius: 10, overflow: 'hidden' },
  map: { ...StyleSheet.absoluteFillObject },
});

export default MapaDelivery;
