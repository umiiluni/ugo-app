import React from 'react';
import { View, StyleSheet, Modal, Dimensions, Image } from 'react-native';
import { Text, Button, Surface, useTheme, Card } from 'react-native-paper';
import { MotiView, AnimatePresence } from 'moti';
import { MapPin, Navigation, DollarSign, Clock } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const NuevoPedidoModal = ({ visible, pedido, onAccept, onDecline }) => {
  const theme = useTheme();

  if (!pedido) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
    >
      <View style={styles.overlay}>
        <AnimatePresence>
          {visible && (
            <MotiView
              from={{ opacity: 0, scale: 0.8, translateY: 100 }}
              animate={{ opacity: 1, scale: 1, translateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, translateY: 100 }}
              transition={{ type: 'spring', damping: 15 }}
              style={styles.modalContainer}
            >
              <Surface style={styles.surface} elevation={5}>
                <View style={styles.header}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>NUEVO PEDIDO</Text>
                  </View>
                  <Text variant="headlineSmall" style={styles.price}>${pedido.total}</Text>
                </View>

                <View style={styles.content}>
                  <View style={styles.infoRow}>
                    <Clock size={20} color={theme.colors.primary} />
                    <Text variant="bodyLarge" style={styles.infoText}>Tiempo estimado: 25 min</Text>
                  </View>

                  <View style={styles.routeContainer}>
                    <View style={styles.routeLine} />
                    <View style={styles.locationPoint}>
                      <MapPin size={24} color={theme.colors.primary} />
                      <View style={styles.locationDetails}>
                        <Text variant="titleMedium">{pedido.Comercio?.nombre}</Text>
                        <Text variant="bodySmall" style={styles.addressText}>{pedido.Comercio?.direccion}</Text>
                      </View>
                    </View>

                    <View style={styles.locationPoint}>
                      <Navigation size={24} color={theme.colors.secondary} />
                      <View style={styles.locationDetails}>
                        <Text variant="titleMedium">Cliente</Text>
                        <Text variant="bodySmall" style={styles.addressText}>{pedido.direccion_entrega}</Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.actions}>
                  <Button 
                    mode="outlined" 
                    onPress={onDecline}
                    style={styles.btnDecline}
                    textColor="#e74c3c"
                  >
                    RECHAZAR
                  </Button>
                  <Button 
                    mode="contained" 
                    onPress={onAccept}
                    style={styles.btnAccept}
                  >
                    ACEPTAR
                  </Button>
                </View>
              </Surface>
            </MotiView>
          )}
        </AnimatePresence>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
  },
  surface: {
    backgroundColor: '#fff',
    borderRadius: 25,
    overflow: 'hidden',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  badge: {
    backgroundColor: '#e67e22',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  price: {
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  content: {
    marginBottom: 30,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 12,
  },
  infoText: {
    marginLeft: 10,
    fontWeight: '500',
  },
  routeContainer: {
    position: 'relative',
    paddingLeft: 10,
  },
  routeLine: {
    position: 'absolute',
    left: 21,
    top: 25,
    bottom: 25,
    width: 2,
    backgroundColor: '#eee',
    borderStyle: 'dashed',
  },
  locationPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  locationDetails: {
    marginLeft: 15,
    flex: 1,
  },
  addressText: {
    color: '#7f8c8d',
  },
  actions: {
    flexDirection: 'row',
    gap: 15,
  },
  btnDecline: {
    flex: 1,
    borderColor: '#e74c3c',
    borderRadius: 12,
  },
  btnAccept: {
    flex: 2,
    borderRadius: 12,
  },
});

export default NuevoPedidoModal;
