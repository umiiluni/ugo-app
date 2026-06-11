import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';

const PerfilScreen = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.nombre?.charAt(0) || 'D'}</Text>
        </View>
        <Text style={styles.name}>{user?.nombre || 'Repartidor'}</Text>
        <Text style={styles.role}>REPARTIDOR</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statVal}>0</Text>
          <Text style={styles.statLab}>Pedidos</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statVal}>5.0</Text>
          <Text style={styles.statLab}>Calificación</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.btnLogout} onPress={logout}>
        <Text style={styles.btnLogoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { alignItems: 'center', marginVertical: 40 },
  avatar: { 
    width: 100, height: 100, borderRadius: 50, backgroundColor: '#e67e22', 
    justifyContent: 'center', alignItems: 'center', marginBottom: 15 
  },
  avatarText: { color: '#fff', fontSize: 40, fontWeight: 'bold' },
  name: { fontSize: 24, fontWeight: 'bold' },
  role: { fontSize: 14, color: '#e67e22', fontWeight: 'bold', letterSpacing: 1 },
  email: { fontSize: 16, color: '#666', marginTop: 5 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 30 },
  statItem: { alignItems: 'center' },
  statVal: { fontSize: 22, fontWeight: 'bold' },
  statLab: { color: '#666' },
  btnLogout: { 
    marginTop: 'auto', backgroundColor: '#ff4d4d', padding: 15, 
    borderRadius: 10, alignItems: 'center' 
  },
  btnLogoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default PerfilScreen;
