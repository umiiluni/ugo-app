import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import api from '../services/api';
import ProductoCard from '../components/ProductoCard';
import { AuthContext } from '../context/AuthContext';

const ProductosScreen = ({ route, navigation }) => {
  const { comercio } = route.params;
  const [productos, setProductos] = useState([]);
  const { cart, addToCart, removeFromCart } = useContext(AuthContext);

  useEffect(() => {
    fetchProductos();
    navigation.setOptions({ title: comercio.nombre });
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
    const item = cart.find(i => i.id === id);
    return item ? item.quantity : 0;
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={productos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProductoCard 
            producto={item} 
            onAdd={addToCart} 
            onRemove={removeFromCart}
            quantity={getQuantity(item.id)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
      
      {totalItems > 0 && (
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => navigation.navigate('Carrito')}
        >
          <Text style={styles.cartButtonText}>Ver Carrito ({totalItems})</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  cartButton: {
    position: 'absolute', bottom: 20, left: 20, right: 20,
    backgroundColor: '#e67e22', padding: 15, borderRadius: 30,
    alignItems: 'center', elevation: 5
  },
  cartButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default ProductosScreen;
