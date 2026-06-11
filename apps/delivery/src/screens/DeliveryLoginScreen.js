import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, Image } from 'react-native';
import { TextInput, Button, Text, Surface, useTheme } from 'react-native-paper';
import { MotiView } from 'moti';
import { useDeliveryStore } from '../store/useStore';
import api from '../services/api';

const DeliveryLoginScreen = () => {
  const theme = useTheme();
  const { setUser, setToken } = useDeliveryStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/login-delivery', { email, password });
      const { user, token } = response.data;
      
      setToken(token);
      setUser(user);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'timing', duration: 1000 }}
        style={styles.logoContainer}
      >
        <Surface style={styles.logoSurface} elevation={4}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2972/2972185.png' }} 
            style={styles.logo} 
          />
        </Surface>
        <Text variant="headlineLarge" style={styles.title}>ugo Delivery</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>Panel de Repartidores</Text>
      </MotiView>

      <MotiView
        from={{ opacity: 0, translateY: 50 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 800, delay: 300 }}
        style={styles.form}
      >
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
          left={<TextInput.Icon icon="email" />}
        />

        <TextInput
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          secureTextEntry
          style={styles.input}
          left={<TextInput.Icon icon="lock" />}
        />

        {error ? (
          <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text>
        ) : null}

        <Button 
          mode="contained" 
          onPress={handleLogin} 
          loading={loading}
          disabled={loading}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          INICIAR SESIÓN
        </Button>

        <TouchableOpacity style={styles.forgotPass}>
          <Text variant="bodySmall">¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>
      </MotiView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoSurface: {
    padding: 15,
    borderRadius: 25,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    fontWeight: 'bold',
    color: '#e67e22',
  },
  subtitle: {
    color: '#7f8c8d',
    marginTop: 5,
  },
  form: {
    width: '100%',
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  error: {
    textAlign: 'center',
    marginBottom: 10,
  },
  forgotPass: {
    alignItems: 'center',
    marginTop: 20,
  },
});

export default DeliveryLoginScreen;
