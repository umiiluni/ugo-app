import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Button, RadioButton, TextInput, Divider } from 'react-native-paper';
import { MapPin, CreditCard, Banknote, ChevronLeft } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import { useCartStore } from '../store/useStore';
import api from '../services/api';

const CheckoutScreen = ({ navigation }) => {
  const { items, getTotal, id_comercio, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('efectivo');
  const [direccion, setDireccion] = useState('Calle Falsa 123, Springfield');
  const [loading, setLoading] = useState(false);
  
  const total = getTotal() + 150;

  const handleConfirmOrder = async () => {
    setLoading(true);
    try {
      const response = await api.post('/pedidos', {
        id_comercio,
        direccion_entrega: direccion,
        ubicacion_destino: { type: 'Point', coordinates: [-77.042793, -12.046374] }, // Springfield mock
        items: items.map(i => ({ id_producto: i.id, cantidad: i.quantity })),
        total,
        metodo_pago: paymentMethod
      });
      
      clearCart();
      navigation.replace('OrderTracking', { pedidoId: response.data.id });
    } catch (error) {
      Alert.alert('Error', 'No pudimos procesar tu pedido. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Finalizar Pedido</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dirección de Entrega</Text>
          <TouchableOpacity style={styles.addressCard}>
            <MapPin size={20} color={theme.colors.primary} />
            <View style={styles.addressInfo}>
              <Text style={styles.addressText}>{direccion}</Text>
              <Text style={styles.addressHint}>Toca para cambiar o ajustar en el mapa</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Método de Pago</Text>
          <RadioButton.Group onValueChange={setPaymentMethod} value={paymentMethod}>
            <TouchableOpacity 
              style={styles.paymentOption} 
              onPress={() => setPaymentMethod('efectivo')}
            >
              <View style={styles.row}>
                <Banknote size={20} color={theme.colors.placeholder} />
                <Text style={styles.paymentText}>Efectivo</Text>
              </View>
              <RadioButton value="efectivo" color={theme.colors.primary} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.paymentOption} 
              onPress={() => setPaymentMethod('tarjeta')}
            >
              <View style={styles.row}>
                <CreditCard size={20} color={theme.colors.placeholder} />
                <Text style={styles.paymentText}>Tarjeta de Crédito/Débito</Text>
              </View>
              <RadioButton value="tarjeta" color={theme.colors.primary} />
            </TouchableOpacity>
          </RadioButton.Group>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumen</Text>
          <View style={styles.summaryCard}>
            {items.map(item => (
              <View key={item.id} style={styles.summaryRow}>
                <Text style={styles.summaryItem}>{item.quantity}x {item.nombre}</Text>
                <Text style={styles.summaryPrice}>${item.precio * item.quantity}</Text>
              </View>
            ))}
            <Divider style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total a pagar</Text>
              <Text style={styles.totalValue}>${total}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          mode="contained" 
          onPress={handleConfirmOrder}
          loading={loading}
          disabled={loading}
          style={styles.confirmBtn}
          contentStyle={{ height: 56 }}
        >
          Confirmar Pedido
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.m, paddingTop: 60, backgroundColor: '#fff' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: spacing.m },
  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: spacing.m, color: theme.colors.text },
  addressCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: spacing.m, borderRadius: 16, elevation: 1 },
  addressInfo: { marginLeft: spacing.m, flex: 1 },
  addressText: { fontSize: 14, fontWeight: '600' },
  addressHint: { fontSize: 12, color: theme.colors.placeholder, marginTop: 2 },
  paymentOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: spacing.m, borderRadius: 16, marginBottom: spacing.s, elevation: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  paymentText: { marginLeft: spacing.m, fontSize: 14, fontWeight: '500' },
  summaryCard: { backgroundColor: '#fff', padding: spacing.m, borderRadius: 16, elevation: 1 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.s },
  summaryItem: { fontSize: 14, color: theme.colors.text },
  summaryPrice: { fontSize: 14, fontWeight: '600' },
  divider: { marginVertical: spacing.s },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: theme.colors.primary },
  footer: { padding: spacing.m, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee', paddingBottom: 40 },
  confirmBtn: { borderRadius: 16 },
});

export default CheckoutScreen;
