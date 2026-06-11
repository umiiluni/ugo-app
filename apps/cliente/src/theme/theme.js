import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF4500', // Naranja Ugo
    secondary: '#2ECC71', // Verde éxito
    background: '#F8F9FA',
    surface: '#FFFFFF',
    text: '#1C1C1E',
    placeholder: '#8E8E93',
    error: '#FF3B30',
    accent: '#5856D6',
  },
  roundness: 12,
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
};
