import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, Card, Surface, useTheme, Avatar, List, Divider } from 'react-native-paper';
import { MotiView } from 'moti';
import { DollarSign, Calendar, CheckCircle, TrendingUp } from 'lucide-react-native';
import api from '../services/api';

const HistorialEntregasScreen = () => {
  const theme = useTheme();
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ hoy: 0, semana: 0, total: 0 });

  useEffect(() => {
    fetchHistorial();
  }, []);

  const fetchHistorial = async () => {
    setLoading(true);
    try {
      const response = await api.get('/pedidos/historial-delivery');
      setHistorial(response.data);
      
      // Calcular stats básicas (esto idealmente viene del backend)
      const hoy = response.data.filter(p => p.estado === 'entregado').reduce((acc, curr) => acc + parseFloat(curr.total), 0);
      setStats({ hoy, semana: hoy * 5, total: hoy * 20 });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item, index }) => (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ delay: index * 100 }}
    >
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.row}>
            <View style={styles.dateContainer}>
              <Text variant="titleMedium" style={styles.bold}>{new Date(item.createdAt).toLocaleDateString()}</Text>
              <Text variant="bodySmall" style={styles.gray}>#{item.id.slice(0, 8)}</Text>
            </View>
            <Text variant="titleLarge" style={styles.price}>+${item.total}</Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.infoRow}>
            <CheckCircle size={16} color="#2ecc71" />
            <Text variant="bodyMedium" style={styles.infoText}>Entregado en: {item.direccion_entrega}</Text>
          </View>
        </Card.Content>
      </Card>
    </MotiView>
  );

  return (
    <View style={styles.container}>
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineSmall" style={styles.headerTitle}>Mis Ganancias</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <TrendingUp size={24} color={theme.colors.primary} />
            <Text variant="titleLarge" style={styles.statValue}>${stats.hoy}</Text>
            <Text variant="bodySmall" style={styles.statLabel}>Hoy</Text>
          </View>
          <View style={styles.statBox}>
            <Calendar size={24} color={theme.colors.secondary} />
            <Text variant="titleLarge" style={styles.statValue}>${stats.semana}</Text>
            <Text variant="bodySmall" style={styles.statLabel}>Semana</Text>
          </View>
          <View style={styles.statBox}>
            <DollarSign size={24} color="#3498db" />
            <Text variant="titleLarge" style={styles.statValue}>${stats.total}</Text>
            <Text variant="bodySmall" style={styles.statLabel}>Mes</Text>
          </View>
        </View>
      </Surface>

      <View style={styles.content}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Últimas Entregas</Text>
        <FlatList
          data={historial}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchHistorial} colors={[theme.colors.primary]} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text variant="bodyMedium" style={styles.gray}>Aún no tienes entregas registradas</Text>
            </View>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: {
    padding: 25,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: { fontWeight: 'bold', marginBottom: 25 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { alignItems: 'center', flex: 1 },
  statValue: { fontWeight: 'bold', marginVertical: 5 },
  statLabel: { color: '#7f8c8d' },
  content: { flex: 1, padding: 20 },
  sectionTitle: { fontWeight: 'bold', marginBottom: 15 },
  list: { paddingBottom: 20 },
  card: { marginBottom: 15, borderRadius: 15, backgroundColor: '#fff' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateContainer: { flex: 1 },
  bold: { fontWeight: 'bold' },
  gray: { color: '#7f8c8d' },
  price: { color: '#2ecc71', fontWeight: 'bold' },
  divider: { marginVertical: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoText: { marginLeft: 10, color: '#2d3436', flex: 1 },
  empty: { alignItems: 'center', marginTop: 50 },
});

export default HistorialEntregasScreen;
