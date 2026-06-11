import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { IconButton, Badge, Divider, Card } from 'react-native-paper';
import { ChevronLeft, ShoppingBag, Plus, Minus } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import api from '../services/api';
import { useCartStore } from '../store/useStore';
import { MotiView, AnimatePresence } from 'moti';

const ProductoCard = ({ producto, onAdd, onRemove, quantity }) => (
  <Card style={styles.prodCard}>
    <Image source={{ uri: producto.imagen_url || 'https://via.placeholder.com/150' }} style={styles.prodImage} />
    <View style={styles.prodInfo}>
      <Text style={styles.prodName} numberOfLines={2}>{producto.nombre}</Text>
      <Text style={styles.prodPrice}>${producto.precio}</Text>
      
      <View style={styles.prodActions}>
        {quantity > 0 ? (
          <MotiView 
            from={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={styles.counter}
          >
            <TouchableOpacity onPress={() => onRemove(producto.id)} style={styles.actionBtn}>
              <Minus size={16} color={theme.colors.primary} />
            </TouchableOpacity>
            <Text style={styles.quantity}>{quantity}</Text>
            <TouchableOpacity onPress={() => onAdd(producto)} style={styles.actionBtn}>
              <Plus size={16} color={theme.colors.primary} />
            </TouchableOpacity>
          </MotiView>
        ) : (
          <TouchableOpacity 
            onPress={() => onAdd(producto)} 
            style={styles.addBtn}
          >
            <Plus size={20} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  </Card>
);

const ComercioDetailScreen = ({ route, navigation }) => {
  const { comercio } = route.params;
  const [productos, setProductos] = useState([]);
  const { items, addItem, removeItem, id_comercio } = useCartStore();

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const response = await api.get(`/productos/comercio/${comercio.id}`);
      setProductos(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getQuantity = (id) => {
    const item = items.find(i => i.id === id);
    return item ? item.quantity : 0;
  };

  const totalItems = items.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <View style={styles.container}>
      <ScrollView stickyHeaderIndices={[1]} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image source={{ uri: comercio.imagen_url || 'https://via.placeholder.com/400x200' }} style={styles.banner} />
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.title}>{comercio.nombre}</Text>
          <Text style={styles.subtitle}>{comercio.direccion}</Text>
          <Divider style={styles.divider} />
          <Text style={styles.sectionTitle}>Menú</Text>
        </View>

        <View style={styles.productsList}>
          {productos.map((item) => (
            <ProductoCard 
              key={item.id}
              producto={item}
              onAdd={(p) => addItem(p, comercio.id)}
              onRemove={removeItem}
              quantity={getQuantity(item.id)}
            />
          ))}
        </View>
      </ScrollView>

      {totalItems > 0 && (
        <MotiView 
          from={{ translateY: 100 }}
          animate={{ translateY: 0 }}
          style={styles.cartBar}
        >
          <TouchableOpacity 
            style={styles.cartButton}
            onPress={() => navigation.navigate('Carrito')}
          >
            <View style={styles.cartInfo}>
              <Badge size={24} style={styles.badge}>{totalItems}</Badge>
              <Text style={styles.cartText}>Ver Carrito</Text>
            </View>
            <Text style={styles.cartTotal}>${useCartStore.getState().getTotal()}</Text>
          </TouchableOpacity>
        </MotiView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 200, width: '100%' },
  banner: { width: '100%', height: '100%' },
  backBtn: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 20 },
  infoContainer: { padding: spacing.m, backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, color: theme.colors.placeholder, marginTop: 4 },
  divider: { marginVertical: spacing.m },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: spacing.m },
  productsList: { paddingHorizontal: spacing.m, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  prodCard: { width: '48%', marginBottom: spacing.m, borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff', elevation: 2 },
  prodImage: { width: '100%', height: 120 },
  prodInfo: { padding: spacing.s },
  prodName: { fontSize: 14, fontWeight: '600', height: 40 },
  prodPrice: { fontSize: 16, fontWeight: 'bold', color: theme.colors.primary, marginTop: 4 },
  prodActions: { marginTop: 8, height: 32 },
  addBtn: { backgroundColor: theme.colors.primary, width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-end' },
  counter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F0F0F0', borderRadius: 16, paddingHorizontal: 4, height: 32 },
  actionBtn: { padding: 4 },
  quantity: { fontSize: 14, fontWeight: 'bold' },
  cartBar: { position: 'absolute', bottom: 20, left: 20, right: 20, elevation: 5 },
  cartButton: { backgroundColor: theme.colors.primary, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 16 },
  cartInfo: { flexDirection: 'row', alignItems: 'center' },
  badge: { backgroundColor: '#fff', color: theme.colors.primary, marginRight: 8 },
  cartText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cartTotal: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default ComercioDetailScreen;
