import React from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { theme, spacing } from '../theme/theme';
import { useAuthStore } from '../store/useStore';
import api from '../services/api';

const schema = z.object({
  nombre: z.string().min(3, 'Nombre demasiado corto'),
  email: z.string().email('Email inválido'),
  telefono: z.string().min(8, 'Teléfono inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

const RegisterScreen = ({ navigation }) => {
  const setToken = useAuthStore((state) => state.setToken);
  const setUser = useAuthStore((state) => state.setUser);

  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { nombre: '', email: '', telefono: '', password: '' }
  });

  const onSubmit = async (data) => {
    try {
      const response = await api.post('/auth/register', { ...data, rol: 'CLIENTE' });
      setToken(response.data.token);
      setUser(response.data.user);
    } catch (error) {
      alert(error.response?.data?.error || 'Error al registrarse');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Crea tu cuenta</Text>
        <Text style={styles.subtitle}>Únete a la comunidad Ugo</Text>

        <Controller
          control={control}
          name="nombre"
          render={({ field: { onChange, value } }) => (
            <View style={styles.inputContainer}>
              <TextInput
                label="Nombre Completo"
                value={value}
                onChangeText={onChange}
                mode="outlined"
                error={!!errors.nombre}
              />
              <HelperText type="error" visible={!!errors.nombre}>
                {errors.nombre?.message}
              </HelperText>
            </View>
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <View style={styles.inputContainer}>
              <TextInput
                label="Email"
                value={value}
                onChangeText={onChange}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                error={!!errors.email}
              />
              <HelperText type="error" visible={!!errors.email}>
                {errors.email?.message}
              </HelperText>
            </View>
          )}
        />

        <Controller
          control={control}
          name="telefono"
          render={({ field: { onChange, value } }) => (
            <View style={styles.inputContainer}>
              <TextInput
                label="Teléfono"
                value={value}
                onChangeText={onChange}
                mode="outlined"
                keyboardType="phone-pad"
                error={!!errors.telefono}
              />
              <HelperText type="error" visible={!!errors.telefono}>
                {errors.telefono?.message}
              </HelperText>
            </View>
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <View style={styles.inputContainer}>
              <TextInput
                label="Contraseña"
                value={value}
                onChangeText={onChange}
                mode="outlined"
                secureTextEntry
                error={!!errors.password}
              />
              <HelperText type="error" visible={!!errors.password}>
                {errors.password?.message}
              </HelperText>
            </View>
          )}
        />

        <Button 
          mode="contained" 
          onPress={handleSubmit(onSubmit)} 
          loading={isSubmitting}
          style={styles.button}
        >
          Registrarse
        </Button>

        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.link}
        >
          <Text style={styles.linkText}>¿Ya tienes cuenta? Inicia sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: spacing.xl, justifyContent: 'center', flexGrow: 1 },
  title: { fontSize: 32, fontWeight: 'bold', color: theme.colors.text, marginBottom: spacing.xs },
  subtitle: { fontSize: 18, color: theme.colors.placeholder, marginBottom: spacing.xl },
  inputContainer: { marginBottom: spacing.s },
  button: { marginTop: spacing.l, paddingVertical: 8 },
  link: { marginTop: spacing.xl, alignItems: 'center' },
  linkText: { color: theme.colors.primary, fontWeight: '600' },
});

export default RegisterScreen;
