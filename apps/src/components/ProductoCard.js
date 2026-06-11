import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const ProductoCard = ({ producto, onAdd, onRemove, quantity = 0 }) => {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{producto.nombre}</Text>
        <Text style={styles.description} numberOfLines={2}>{producto.descripcion}</Text>
        <Text style={styles.price}>${producto.precio}</Text>
      </View>
      
      <View style={styles.actions}>
        {quantity > 0 ? (
          <View style={styles.counter}>
            <TouchableOpacity style={styles.btnSmall} onPress={() => onRemove(producto.id)}>
              <Text style={styles.btnText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantity}>{quantity}</Text>
            <TouchableOpacity style={styles.btnSmall} onPress={() => onAdd(producto, producto.id_comercio)}>
              <Text style={styles.btnText}>+</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.btnAdd} onPress={() => onAdd(producto, producto.id_comercio)}>
            <Text style={styles.btnAddText}>Agregar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  info: { flex: 1, marginRight: 10 },
  name: { fontSize: 16, fontWeight: 'bold' },
  description: { fontSize: 14, color: '#666', marginVertical: 4 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#e67e22' },
  actions: { alignItems: 'center' },
  counter: { flexDirection: 'row', alignItems: 'center' },
  btnSmall: {
    backgroundColor: '#e67e22',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  quantity: { marginHorizontal: 10, fontSize: 16, fontWeight: 'bold' },
  btnAdd: {
    backgroundColor: '#e67e22',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20
  },
  btnAddText: { color: '#fff', fontWeight: 'bold' }
});

export default ProductoCard;
