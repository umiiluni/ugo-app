import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { List, Avatar, Divider, Button } from 'react-native-paper';
import { User, MapPin, CreditCard, Bell, LogOut, ChevronRight, HelpCircle } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import { useAuthStore } from '../store/useStore';

const PerfilScreen = ({ navigation }) => {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar.Text 
          size={80} 
          label={user?.nombre?.charAt(0) || 'U'} 
          style={styles.avatar} 
          labelStyle={styles.avatarLabel}
        />
        <View style={styles.headerText}>
          <Text style={styles.name}>{user?.nombre || 'Usuario Ugo'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mi Cuenta</Text>
        <List.Item
          title="Mis Direcciones"
          left={props => <MapPin {...props} size={20} color={theme.colors.placeholder} />}
          right={props => <ChevronRight {...props} size={20} color={theme.colors.placeholder} />}
          onPress={() => {}}
          style={styles.listItem}
        />
        <Divider />
        <List.Item
          title="Métodos de Pago"
          left={props => <CreditCard {...props} size={20} color={theme.colors.placeholder} />}
          right={props => <ChevronRight {...props} size={20} color={theme.colors.placeholder} />}
          onPress={() => {}}
          style={styles.listItem}
        />
        <Divider />
        <List.Item
          title="Historial de Pedidos"
          left={props => <User {...props} size={20} color={theme.colors.placeholder} />}
          right={props => <ChevronRight {...props} size={20} color={theme.colors.placeholder} />}
          onPress={() => navigation.navigate('Historial')}
          style={styles.listItem}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferencias</Text>
        <List.Item
          title="Notificaciones"
          left={props => <Bell {...props} size={20} color={theme.colors.placeholder} />}
          right={props => <ChevronRight {...props} size={20} color={theme.colors.placeholder} />}
          onPress={() => navigation.navigate('Notificaciones')}
          style={styles.listItem}
        />
        <Divider />
        <List.Item
          title="Ayuda y Soporte"
          left={props => <HelpCircle {...props} size={20} color={theme.colors.placeholder} />}
          right={props => <ChevronRight {...props} size={20} color={theme.colors.placeholder} />}
          onPress={() => {}}
          style={styles.listItem}
        />
      </View>

      <Button 
        mode="outlined" 
        onPress={handleLogout} 
        style={styles.logoutBtn}
        textColor={theme.colors.error}
        icon={({ size, color }) => <LogOut size={size} color={color} />}
      >
        Cerrar Sesión
      </Button>
      
      <Text style={styles.version}>Ugo App v1.0.0</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', alignItems: 'center', padding: spacing.xl, backgroundColor: '#fff', paddingTop: 80 },
  avatar: { backgroundColor: theme.colors.primary },
  avatarLabel: { fontWeight: 'bold' },
  headerText: { marginLeft: spacing.l },
  name: { fontSize: 20, fontWeight: 'bold', color: theme.colors.text },
  email: { fontSize: 14, color: theme.colors.placeholder, marginTop: 4 },
  section: { marginTop: spacing.l, backgroundColor: '#fff' },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: theme.colors.placeholder, marginHorizontal: spacing.m, marginVertical: spacing.s, textTransform: 'uppercase' },
  listItem: { paddingVertical: spacing.s },
  logoutBtn: { margin: spacing.xl, borderColor: theme.colors.error, borderRadius: 12 },
  version: { textAlign: 'center', color: theme.colors.placeholder, fontSize: 12, marginBottom: 40 },
});

export default PerfilScreen;
