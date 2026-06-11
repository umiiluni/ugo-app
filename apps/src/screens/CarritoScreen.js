import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Button, Divider, IconButton } from 'react-native-paper';
import { Trash2, Plus, Minus, ChevronLeft } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import { useCartStore } from '../store/useStore';
import { MotiView, AnimatePresence } from 'moti';

const CarritoItem = ({ item, onAdd, onRemove }) => (
  <MotiView
    from={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    style={styles.itemContainer}
  >
    <Image source={{ uri: item.imagen_url || 'https://via.placeholder.com/80' }} style={styles.itemImage} />
    <View style={styles.itemInfo}>
      <Text style={styles.itemName} numberOfLines={1}>{item.nombre}</Text>
      <Text style={styles.itemPrice}>${item.precio}</Text>
    </View>
    <View style={styles.itemActions}>
      <TouchableOpacity onPress={() => onRemove(item.id)} style={styles.actionBtn}>
        <Minus size={16} color={theme.colors.primary} />
      </TouchableOpacity>
      <Text style={styles.quantity}>{item.quantity}</Text>
      <TouchableOpacity onPress={() => onAdd(item, item.id_comercio)} style={styles.actionBtn}>
        <Plus size={16} color={theme.colors.primary} />
      </TouchableOpacity>
    </View>
  </MotiView>
);

const CarritoScreen = ({ navigation }) => {
  const { items, addItem, removeItem, getTotal, clearCart } = useCartStore();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <MotiView
          from={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={styles.emptyContent}
        >
          <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
          <Text style={styles.emptySubtitle}>Agrega algo delicioso para comenzar.</Text>
          <Button 
            mode="contained" 
            onPress={() => navigation.navigate('Inicio')}
            style={styles.emptyBtn}
          >
            Explorar Comercios
          </Button>
        </MotiView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mi Carrito</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Vaciar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        renderItem={({ item }) => (
          <CarritoItem item={item} onAdd={addItem} onRemove={removeItem} />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>${total}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Envío</Text>
          <Text style={styles.totalValue}>$150</Text>
        </View>
        <Divider style={styles.divider} />
        <View style={styles.totalRow}>
          <Text style={styles.grandTotalLabel}>Total</Text>
          <Text style={styles.grandTotalValue}>${total + 150}</Text>
        </View>
        
        <Button 
          mode="contained" 
          onPress={() => navigation.navigate('Checkout')}
          style={styles.checkoutBtn}
          contentStyle={{ height: 56 }}
        >
          Continuar al Pago
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.m, paddingTop: 60 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  clearText: { color: theme.colors.error, fontWeight: '600' },
  list: { padding: spacing.m },
  itemContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.m, backgroundColor: '#F8F9FA', padding: spacing.s, borderRadius: 12 },
  itemImage: { width: 60, height: 60, borderRadius: 8 },
  itemInfo: { flex: 1, marginLeft: spacing.m },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemPrice: { fontSize: 14, color: theme.colors.primary, fontWeight: 'bold', marginTop: 4 },
  itemActions: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 4 },
  actionBtn: { padding: 8 },
  quantity: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 8 },
  footer: { padding: spacing.m, borderTopWidth: 1, borderTopColor: '#eee', paddingBottom: 40 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.s },
  totalLabel: { color: theme.colors.placeholder },
  totalValue: { fontWeight: '600' },
  grandTotalLabel: { fontSize: 18, fontWeight: 'bold' },
  grandTotalValue: { fontSize: 18, fontWeight: 'bold', color: theme.colors.primary },
  divider: { marginVertical: spacing.m },
  checkoutBtn: { borderRadius: 16, marginTop: spacing.m },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  emptyContent: { alignItems: 'center' },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', marginTop: spacing.m },
  emptySubtitle: { fontSize: 16, color: theme.colors.placeholder, textAlign: 'center', marginTop: spacing.s },
  emptyBtn: { marginTop: spacing.xl, borderRadius: 25 },
});

export default CarritoScreen;
