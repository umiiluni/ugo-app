import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const EstadoPedido = ({ currentStatus, onUpdateStatus }) => {
  const states = [
    { key: 'confirmado', label: 'Llegué al comercio' },
    { key: 'en preparación', label: 'Pedido retirado' },
    { key: 'en camino', label: 'Llegué al cliente' },
    { key: 'entregado', label: 'Entregado' }
  ];

  const getNextState = () => {
    switch (currentStatus) {
      case 'confirmado': return states[1];
      case 'en preparación': return states[2];
      case 'en camino': return states[3];
      default: return null;
    }
  };

  const next = getNextState();

  if (!next) return (
    <View style={styles.completed}>
      <Text style={styles.completedText}>Pedido finalizado</Text>
    </View>
  );

  return (
    <TouchableOpacity 
      style={styles.button} 
      onPress={() => onUpdateStatus(next.key)}
    >
      <Text style={styles.buttonText}>{next.label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#e67e22',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  completed: { padding: 15, alignItems: 'center' },
  completedText: { color: 'green', fontWeight: 'bold' }
});

export default EstadoPedido;
