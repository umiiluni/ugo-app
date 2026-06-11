import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Image, TouchableOpacity } from 'react-native';
import { Searchbar, Card, Badge } from 'react-native-paper';
import { MapPin, Clock, Star } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';
import api from '../services/api';
import { MotiView } from 'moti';

const SkeletonComercio = () => (
  <View style={styles.cardSkeleton}>
    <MotiView
      from={{ opacity: 0.3 }}
      animate={{ opacity: 0.7 }}
      transition={{ type: 'timing', duration: 1000, loop: true }}
      style={styles.imageSkeleton}
    />
    <View style={styles.infoSkeleton}>
      <MotiView
        from={{ opacity: 0.3 }}
        animate={{ opacity: 0.7 }}
        transition={{ type: 'timing', duration: 1000, loop: true }}
        style={styles.titleSkeleton}
      />
      <MotiView
        from={{ opacity: 0.3 }}
        animate={{ opacity: 0.7 }}
        transition={{ type: 'timing', duration: 1000, loop: true }}
        style={styles.textSkeleton}
      />
    </View>
  </View>
);

const ComercioCard = ({ comercio, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
    <Card style={styles.card}>
      <Image 
        source={{ uri: comercio.imagen_url || 'https://via.placeholder.com/300x150' }} 
        style={styles.cardImage} 
      />
      <View style={styles.cardContent}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>{comercio.nombre}</Text>
          <View style={styles.rating}>
            <Star size={14} color="#FFD700" fill="#FFD700" />
            <Text style={styles.ratingText}>4.5</Text>
          </View>
        </View>
        
        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Clock size={14} color={theme.colors.placeholder} />
            <Text style={styles.detailText}>20-30 min</Text>
          </View>
          <View style={styles.detailItem}>
            <MapPin size={14} color={theme.colors.placeholder} />
            <Text style={styles.detailText}>1.2 km</Text>
          </View>
        </View>
      </View>
    </Card>
  </TouchableOpacity>
);

const HomeScreen = ({ navigation }) => {
  const [comercios, setComercios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchComercios = async () => {
    try {
      const response = await api.get('/comercios');
      setComercios(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchComercios();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchComercios();
  };

  const filteredComercios = comercios.filter(c => 
    c.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Entregar en</Text>
        <TouchableOpacity style={styles.addressSelector}>
          <MapPin size={16} color={theme.colors.primary} />
          <Text style={styles.address}>Calle Falsa 123, Springfield</Text>
        </TouchableOpacity>
      </View>

      <Searchbar
        placeholder="¿Qué se te antoja hoy?"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
        iconColor={theme.colors.primary}
      />

      {loading ? (
        <FlatList
          data={[1, 2, 3]}
          renderItem={() => <SkeletonComercio />}
          keyExtractor={(item) => item.toString()}
          contentContainerStyle={styles.list}
        />
      ) : (
        <FlatList
          data={filteredComercios}
          renderItem={({ item }) => (
            <ComercioCard 
              comercio={item} 
              onPress={() => navigation.navigate('ComercioDetail', { comercio: item })} 
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.primary]} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No encontramos comercios.</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { padding: spacing.m, backgroundColor: '#fff' },
  welcome: { fontSize: 12, color: theme.colors.placeholder },
  addressSelector: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  address: { fontSize: 16, fontWeight: 'bold', marginLeft: 4 },
  searchbar: { margin: spacing.m, elevation: 2, borderRadius: 12, backgroundColor: '#fff' },
  list: { padding: spacing.m },
  card: { marginBottom: spacing.m, borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff' },
  cardImage: { width: '100%', height: 160 },
  cardContent: { padding: spacing.m },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  rating: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E6', padding: 4, borderRadius: 8 },
  ratingText: { fontSize: 12, fontWeight: 'bold', color: '#FFD700', marginLeft: 4 },
  details: { flexDirection: 'row', marginTop: spacing.s },
  detailItem: { flexDirection: 'row', alignItems: 'center', marginRight: spacing.m },
  detailText: { fontSize: 13, color: theme.colors.placeholder, marginLeft: 4 },
  cardSkeleton: { marginBottom: spacing.m, backgroundColor: '#fff', borderRadius: 16, padding: spacing.m },
  imageSkeleton: { width: '100%', height: 160, backgroundColor: '#E1E9EE', borderRadius: 8 },
  infoSkeleton: { marginTop: spacing.m },
  titleSkeleton: { width: '60%', height: 20, backgroundColor: '#E1E9EE', borderRadius: 4, marginBottom: 8 },
  textSkeleton: { width: '40%', height: 16, backgroundColor: '#E1E9EE', borderRadius: 4 },
  empty: { flex: 1, alignItems: 'center', marginTop: 50 },
  emptyText: { color: theme.colors.placeholder },
});

export default HomeScreen;
