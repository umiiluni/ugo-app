import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const CarritoItem = ({ item, onAdd, onRemove }) => {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.nombre}</Text>
        <Text style={styles.subtotal}>${(item.precio * item.quantity).toFixed(2)}</Text>
      </View>
      <View style={styles.counter}>
        <TouchableOpacity style={styles.btn} onPress={() => onRemove(item.id)}>
          <Text style={styles.btnText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => onAdd(item, item.id_comercio)}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '500' },
  subtotal: { fontSize: 14, color: '#e67e22', marginTop: 4 },
  counter: { flexDirection: 'row', alignItems: 'center' },
  btn: {
    width: 25,
    height: 25,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: { fontSize: 18, fontWeight: 'bold' },
  quantity: { marginHorizontal: 12, fontSize: 16 }
});

export default CarritoItem;
