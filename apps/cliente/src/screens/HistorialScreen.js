import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Card, Chip } from 'react-native-paper';
import { ChevronRight, Calendar, ShoppingBag } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import api from '../services/api';

const HistorialScreen = ({ navigation }) => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistorial();
  }, []);

  const fetchHistorial = async () => {
    try {
      const response = await api.get('/pedidos/cliente');
      setPedidos(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'entregado': return '#2ECC71';
      case 'cancelado': return '#FF3B30';
      default: return theme.colors.primary;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('OrderTracking', { pedidoId: item.id })}
      activeOpacity={0.7}
    >
      <Card style={styles.card}>
        <View style={styles.cardRow}>
          <View style={styles.iconContainer}>
            <ShoppingBag size={20} color={theme.colors.primary} />
          </View>
          <View style={styles.info}>
            <Text style={styles.comercioName}>{item.Comercio?.nombre}</Text>
            <View style={styles.dateRow}>
              <Calendar size={12} color={theme.colors.placeholder} />
              <Text style={styles.dateText}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
          </View>
          <View style={styles.endInfo}>
            <Text style={styles.total}>${item.total}</Text>
            <Chip 
              textStyle={styles.statusText} 
              style={[styles.statusChip, { backgroundColor: getStatusColor(item.estado) + '20' }]}
              selectedColor={getStatusColor(item.estado)}
            >
              {item.estado}
            </Chip>
          </View>
          <ChevronRight size={20} color={theme.colors.placeholder} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Pedidos</Text>
      <FlatList
        data={pedidos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        onRefresh={fetchHistorial}
        refreshing={loading}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Aún no has realizado pedidos.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: 'bold', marginHorizontal: spacing.m, marginBottom: spacing.m },
  list: { padding: spacing.m },
  card: { marginBottom: spacing.m, padding: spacing.m, borderRadius: 16, backgroundColor: '#fff' },
  cardRow: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF5F0', justifyContent: 'center', alignItems: 'center' },
  info: { flex: 1, marginLeft: spacing.m },
  comercioName: { fontSize: 16, fontWeight: 'bold' },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  dateText: { fontSize: 12, color: theme.colors.placeholder, marginLeft: 4 },
  endInfo: { alignItems: 'flex-end', marginRight: spacing.s },
  total: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  statusChip: { height: 24, padding: 0 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  empty: { flex: 1, alignItems: 'center', marginTop: 50 },
  emptyText: { color: theme.colors.placeholder },
});

export default HistorialScreen;
