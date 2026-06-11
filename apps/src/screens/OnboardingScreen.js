import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';
import { theme, spacing } from '../theme/theme';
import { MotiView } from 'moti';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: '¡Bienvenido a Ugo!',
    description: 'Tus comidas favoritas de los mejores comercios a la puerta de tu casa.',
    color: '#FF4500',
  },
  {
    id: '2',
    title: 'Rápido y Seguro',
    description: 'Seguimiento en tiempo real de tu pedido desde el local hasta tu mano.',
    color: '#2ECC71',
  },
  {
    id: '3',
    title: 'Paga como quieras',
    description: 'Aceptamos todos los medios de pago. Fácil, rápido y sin complicaciones.',
    color: '#5856D6',
  },
];

const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderItem = ({ item }) => (
    <View style={[styles.slide, { backgroundColor: item.color }]}>
      <MotiView
        from={{ opacity: 0, translateY: 50 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 1000 }}
        style={styles.content}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </MotiView>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={SLIDES}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />
      
      <View style={styles.footer}>
        <View style={styles.indicatorContainer}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.indicator,
                { backgroundColor: i === currentIndex ? '#fff' : 'rgba(255,255,255,0.5)' },
              ]}
            />
          ))}
        </View>
        
        <Button
          mode="contained"
          buttonColor="#fff"
          textColor={SLIDES[currentIndex].color}
          onPress={() => navigation.replace('Login')}
          style={styles.button}
        >
          Comenzar
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  slide: { width, height, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  content: { alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: spacing.m },
  description: { fontSize: 18, color: '#fff', textAlign: 'center', opacity: 0.9 },
  footer: { position: 'absolute', bottom: 50, width: '100%', alignItems: 'center' },
  indicatorContainer: { flexDirection: 'row', marginBottom: spacing.l },
  indicator: { width: 10, height: 10, borderRadius: 5, marginHorizontal: 5 },
  button: { width: width * 0.8, height: 50, justifyContent: 'center', borderRadius: 25 },
});

export default OnboardingScreen;
