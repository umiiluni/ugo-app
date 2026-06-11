import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { List, Avatar, Divider } from 'react-native-paper';
import { Bell, ShoppingBag, Info, CheckCircle } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: '¡Tu pedido está en camino!',
    description: 'El repartidor ya retiró tu pedido de Pizzería Napolitana.',
    type: 'order',
    time: 'Hace 5 min',
    icon: ShoppingBag,
  },
  {
    id: '2',
    title: 'Nueva promoción disponible',
    description: '2x1 en hamburguesas en Burger King Springfield.',
    type: 'promo',
    time: 'Hace 2 horas',
    icon: Bell,
  },
  {
    id: '3',
    title: 'Pedido entregado',
    description: '¡Gracias por elegir Ugo! Califica tu experiencia.',
    type: 'success',
    time: 'Ayer',
    icon: CheckCircle,
  },
];

const NotificacionesScreen = () => {
  const getIconColor = (type) => {
    switch (type) {
      case 'order': return theme.colors.primary;
      case 'success': return theme.colors.secondary;
      default: return theme.colors.accent;
    }
  };

  const renderItem = ({ item }) => (
    <List.Item
      title={item.title}
      description={item.description}
      titleStyle={styles.notifTitle}
      descriptionStyle={styles.notifDesc}
      left={props => (
        <View style={[styles.iconContainer, { backgroundColor: getIconColor(item.type) + '15' }]}>
          <item.icon size={20} color={getIconColor(item.type)} />
        </View>
      )}
      right={() => <Text style={styles.timeText}>{item.time}</Text>}
      style={styles.listItem}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notificaciones</Text>
      </View>
      <FlatList
        data={MOCK_NOTIFICATIONS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={Divider}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Bell size={48} color={theme.colors.placeholder} />
            <Text style={styles.emptyText}>No tienes notificaciones nuevas.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { paddingTop: 60, paddingHorizontal: spacing.m, paddingBottom: spacing.m },
  title: { fontSize: 24, fontWeight: 'bold' },
  list: { flexGrow: 1 },
  listItem: { paddingVertical: spacing.m },
  iconContainer: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginLeft: spacing.s },
  notifTitle: { fontSize: 16, fontWeight: 'bold', color: theme.colors.text },
  notifDesc: { fontSize: 14, color: theme.colors.placeholder, marginTop: 2 },
  timeText: { fontSize: 12, color: theme.colors.placeholder, alignSelf: 'flex-start', marginTop: 4, marginRight: spacing.s },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  emptyText: { marginTop: spacing.m, color: theme.colors.placeholder, fontSize: 16 },
});

export default NotificacionesScreen;
