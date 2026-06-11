import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Avatar, List, Surface, Button, useTheme, Divider, Switch } from 'react-native-paper';
import { MotiView } from 'moti';
import { User, Mail, Phone, MapPin, LogOut, ChevronRight, Shield, Bell } from 'lucide-react-native';
import { useDeliveryStore } from '../store/useStore';

const PerfilDeliveryScreen = () => {
  const theme = useTheme();
  const { user, logout } = useDeliveryStore();
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  const profileOptions = [
    { title: 'Datos Personales', icon: User, color: '#3498db' },
    { title: 'Dirección de Trabajo', icon: MapPin, color: '#e67e22' },
    { title: 'Notificaciones', icon: Bell, color: '#f1c40f' },
    { title: 'Seguridad', icon: Shield, color: '#2ecc71' },
  ];

  return (
    <ScrollView style={styles.container}>
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={styles.header}
      >
        <Surface style={styles.avatarSurface} elevation={4}>
          <Avatar.Image 
            size={100} 
            source={{ uri: 'https://i.pravatar.cc/150?u=ugo-delivery' }} 
          />
        </Surface>
        <Text variant="headlineSmall" style={styles.userName}>{user?.nombre || 'Repartidor'}</Text>
        <Text variant="bodyMedium" style={styles.userRole}>Socio Repartidor • Gold</Text>
      </MotiView>

      <View style={styles.content}>
        <Surface style={styles.section} elevation={1}>
          <List.Item
            title="Email"
            description={user?.email || 'repartidor@ugo.com'}
            left={() => <List.Icon icon="email" color={theme.colors.primary} />}
          />
          <Divider />
          <List.Item
            title="Teléfono"
            description={user?.telefono || '+54 11 1234 5678'}
            left={() => <List.Icon icon="phone" color={theme.colors.primary} />}
          />
        </Surface>

        <Text variant="titleMedium" style={styles.sectionTitle}>Ajustes</Text>
        <Surface style={styles.section} elevation={1}>
          {profileOptions.map((item, idx) => (
            <View key={idx}>
              <TouchableOpacity style={styles.optionRow}>
                <View style={styles.optionLeft}>
                  <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                    <item.icon size={20} color={item.color} />
                  </View>
                  <Text variant="bodyLarge" style={styles.optionTitle}>{item.title}</Text>
                </View>
                <ChevronRight size={20} color="#bdc3c7" />
              </TouchableOpacity>
              {idx < profileOptions.length - 1 && <Divider />}
            </View>
          ))}
          <Divider />
          <View style={styles.optionRow}>
            <View style={styles.optionLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#2d343620' }]}>
                <Bell size={20} color="#2d3436" />
              </View>
              <Text variant="bodyLarge" style={styles.optionTitle}>Modo Oscuro</Text>
            </View>
            <Switch value={isDarkMode} onValueChange={setIsDarkMode} color={theme.colors.primary} />
          </View>
        </Surface>

        <Button 
          mode="outlined" 
          onPress={logout} 
          style={styles.logoutBtn}
          textColor="#e74c3c"
          icon="logout"
        >
          CERRAR SESIÓN
        </Button>
        
        <Text variant="bodySmall" style={styles.version}>ugo Delivery v1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  avatarSurface: {
    borderRadius: 60,
    padding: 5,
    backgroundColor: '#fff',
    marginBottom: 15,
  },
  userName: { fontWeight: 'bold' },
  userRole: { color: '#7f8c8d', marginTop: 5 },
  content: { padding: 20 },
  section: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 25,
  },
  sectionTitle: { fontWeight: 'bold', marginBottom: 15, marginLeft: 5 },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
  },
  optionLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  optionTitle: { fontWeight: '500' },
  logoutBtn: {
    marginTop: 10,
    borderRadius: 12,
    borderColor: '#e74c3c',
  },
  version: {
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 30,
    color: '#bdc3c7',
  },
});

export default PerfilDeliveryScreen;
