import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Searchbar, List, Divider } from 'react-native-paper';
import { Search, History, TrendingUp, ChevronRight } from 'lucide-react-native';
import { theme, spacing } from '../theme/theme';

const RECENT_SEARCHES = ['Pizza', 'Hamburguesa', 'Sushi', 'Helado'];
const TRENDING = ['2x1 Martes', 'Envío Gratis', 'Comida Mexicana'];

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Buscar comercios o productos"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          autoFocus
        />
      </View>

      {!searchQuery ? (
        <View style={styles.content}>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <History size={18} color={theme.colors.placeholder} />
              <Text style={styles.sectionTitle}>Búsquedas Recientes</Text>
            </View>
            <View style={styles.tagContainer}>
              {RECENT_SEARCHES.map(item => (
                <TouchableOpacity 
                  key={item} 
                  style={styles.tag}
                  onPress={() => setSearchQuery(item)}
                >
                  <Text style={styles.tagText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <TrendingUp size={18} color={theme.colors.placeholder} />
              <Text style={styles.sectionTitle}>Tendencias en Ugo</Text>
            </View>
            {TRENDING.map(item => (
              <List.Item
                key={item}
                title={item}
                left={props => <Search {...props} size={20} color={theme.colors.placeholder} />}
                right={props => <ChevronRight {...props} size={18} color={theme.colors.placeholder} />}
                onPress={() => setSearchQuery(item)}
                style={styles.trendingItem}
              />
            ))}
          </View>
        </View>
      ) : (
        <View style={styles.results}>
          <Text style={styles.resultsText}>Resultados para "{searchQuery}"</Text>
          {/* Aquí iría la lista de resultados filtrados de la API */}
          <View style={styles.empty}>
            <Search size={48} color={theme.colors.placeholder} />
            <Text style={styles.emptyText}>No encontramos resultados.</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { paddingTop: 60, paddingHorizontal: spacing.m, paddingBottom: spacing.s },
  searchbar: { elevation: 0, backgroundColor: '#F0F0F0', borderRadius: 12 },
  content: { padding: spacing.m },
  section: { marginBottom: spacing.xl },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.m },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginLeft: spacing.s, color: theme.colors.text },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { backgroundColor: '#F8F9FA', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8, marginBottom: 8, borderWeight: 1, borderColor: '#eee' },
  tagText: { color: theme.colors.text, fontSize: 14 },
  trendingItem: { paddingVertical: spacing.s },
  results: { flex: 1, padding: spacing.m },
  resultsText: { fontSize: 14, color: theme.colors.placeholder, marginBottom: spacing.m },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  emptyText: { marginTop: spacing.m, color: theme.colors.placeholder, fontSize: 16 },
});

export default SearchScreen;
