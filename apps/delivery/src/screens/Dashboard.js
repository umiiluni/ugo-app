import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import socket from '../services/socket';

const Dashboard = ({ navigation }) => {
  const { user, isWorking, startJornada, stopJornada } = useContext(AuthContext);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPedidos();

    socket.on('newOrder', (order) => {
      Alert.alert('¡Nuevo Pedido!', `Pedido #${order.id.split('-')[0]} asignado.`, [
        { text: 'Ver Detalle', onPress: () => navigation.navigate('PedidoDetail', { pedidoId: order.id }) }
      ]);
      fetchPedidos();
    });

    return () => socket.off('newOrder');
  }, []);

  const fetchPedidos = async () => {
    try {
      const response = await api.get('/pedidos/asignados');
      setPedidos(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleJornada = async () => {
    if (isWorking) {
      await stopJornada();
    } else {
      const res = await startJornada();
      if (!res.success) Alert.alert('Error', res.error);
    }
  };

  const renderPedido = ({ item }) => (
    <TouchableOpacity 
      style={styles.pedidoCard}
      onPress={() => navigation.navigate('PedidoDetail', { pedidoId: item.id })}
    >
      <View style={styles.pedidoInfo}>
        <Text style={styles.pedidoId}>Pedido #{item.id.split('-')[0]}</Text>
        <Text style={styles.pedidoComercio}>{item.Comercio?.nombre}</Text>
        <Text style={styles.pedidoStatus}>{item.estado.toUpperCase()}</Text>
      </View>
      <Text style={styles.pedidoTotal}>${item.total}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Hola, {user?.nombre}</Text>
        <TouchableOpacity 
          style={[styles.jornadaBtn, isWorking ? styles.btnStop : styles.btnStart]}
          onPress={handleToggleJornada}
        >
          <Text style={styles.jornadaBtnText}>
            {isWorking ? 'Detener Jornada' : 'Iniciar Jornada'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Pedidos Asignados</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#e67e22" />
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={item => item.id}
          renderItem={renderPedido}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No tienes pedidos asignados.</Text>}
          onRefresh={fetchPedidos}
          refreshing={loading}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: { 
    padding: 25, backgroundColor: '#fff', borderBottomWidth: 1, 
    borderBottomColor: '#eee', alignItems: 'center' 
  },
  welcome: { fontSize: 18, color: '#666', marginBottom: 15 },
  jornadaBtn: { paddingVertical: 12, paddingHorizontal: 30, borderRadius: 25, elevation: 2 },
  btnStart: { backgroundColor: '#2ecc71' },
  btnStop: { backgroundColor: '#e74c3c' },
  jornadaBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', padding: 20, color: '#333' },
  list: { paddingHorizontal: 20 },
  pedidoCard: { 
    backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 
  },
  pedidoId: { fontWeight: 'bold', color: '#e67e22' },
  pedidoComercio: { fontSize: 16, marginVertical: 3 },
  pedidoStatus: { fontSize: 12, color: '#999' },
  pedidoTotal: { fontSize: 18, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' }
});

export default Dashboard;
