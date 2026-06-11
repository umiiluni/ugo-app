import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

const MapaRuta = ({ userLocation, comercioLocation, destinationLocation }) => {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: userLocation?.latitude || comercioLocation.lat,
          longitude: userLocation?.longitude || comercioLocation.lng,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Mi ubicación */}
        {userLocation && (
          <Marker
            coordinate={userLocation}
            title="Mi ubicación"
            pinColor="green"
          />
        )}

        {/* Comercio */}
        <Marker
          coordinate={{ latitude: comercioLocation.lat, longitude: comercioLocation.lng }}
          title="Comercio (Origen)"
          pinColor="blue"
        />
        
        {/* Cliente */}
        <Marker
          coordinate={{ latitude: destinationLocation.lat, longitude: destinationLocation.lng }}
          title="Cliente (Destino)"
          pinColor="red"
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { height: 300, width: '100%', borderRadius: 15, overflow: 'hidden', marginVertical: 10 },
  map: { ...StyleSheet.absoluteFillObject },
});

export default MapaRuta;
