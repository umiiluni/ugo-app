import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Linking, Platform } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import { useTheme, Button, Surface, Text, IconButton } from 'react-native-paper';
import * as Location from 'expo-location';
import { Navigation, MapPin, Phone } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');
const GOOGLE_MAPS_APIKEY = 'YOUR_GOOGLE_MAPS_APIKEY'; // Placeholder

const MapaRutaScreen = ({ route, navigation }) => {
  const { destLat, destLng, label } = route.params;
  const theme = useTheme();
  const [origin, setOrigin] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let location = await Location.getCurrentPositionAsync({});
      setOrigin({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    })();
  }, []);

  const openExternalMap = () => {
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${destLat},${destLng}`;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`
    });
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: (origin?.latitude + destLat) / 2 || destLat,
          longitude: (origin?.longitude + destLng) / 2 || destLng,
          latitudeDelta: Math.abs(origin?.latitude - destLat) * 2 || 0.05,
          longitudeDelta: Math.abs(origin?.longitude - destLng) * 2 || 0.05,
        }}
        showsUserLocation
      >
        {origin && (
          <MapViewDirections
            origin={origin}
            destination={{ latitude: destLat, longitude: destLng }}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={4}
            strokeColor={theme.colors.primary}
          />
        )}

        <Marker coordinate={{ latitude: destLat, longitude: destLng }} title={label}>
          <View style={[styles.marker, { backgroundColor: theme.colors.secondary }]}>
            <MapPin color="#fff" size={20} />
          </View>
        </Marker>
      </MapView>

      <Surface style={styles.footer} elevation={5}>
        <View style={styles.infoRow}>
          <Navigation size={24} color={theme.colors.primary} />
          <View style={styles.textContainer}>
            <Text variant="titleMedium">Ruta hacia {label}</Text>
            <Text variant="bodySmall">Sigue las indicaciones para llegar</Text>
          </View>
        </View>
        
        <Button 
          mode="contained" 
          onPress={openExternalMap}
          style={styles.btnNav}
          icon="google-maps"
        >
          ABRIR EN GOOGLE MAPS
        </Button>
      </Surface>

      <IconButton
        icon="arrow-left"
        mode="contained"
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      />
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
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 25,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  textContainer: {
    marginLeft: 15,
  },
  btnNav: {
    borderRadius: 12,
    paddingVertical: 5,
  },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#fff',
  },
});

export default MapaRutaScreen;
