import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../theme/colors';
import { HERO_MOCK, MOCK_DATA_TRENDING, MOCK_DATA_RELEASES, MOCK_DATA_POPULAR } from '../data/mockData';
import { MovieItem } from '../types';

const SEARCH_INDEX: MovieItem[] = [
  HERO_MOCK,
  ...MOCK_DATA_TRENDING,
  ...MOCK_DATA_RELEASES,
  ...MOCK_DATA_POPULAR,
].filter((item, index, self) => index === self.findIndex((t) => t.id === item.id)).map(item => ({
  ...item,
  title: item.title || `Movie ${item.id}`,
}));

const TOP_SEARCHES = SEARCH_INDEX.slice(0, 5);

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!query.trim()) return [];
    return SEARCH_INDEX.filter(item => 
      item.title?.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const dataToRender = query.trim() ? filteredData : TOP_SEARCHES;
  const headerText = query.trim() ? `Results (${filteredData.length})` : 'Top Searches';

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top + 10, 30) }]}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Search movies, shows..."
          placeholderTextColor={COLORS.textMuted}
          selectionColor={COLORS.accent}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
        {query.length > 0 ? (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ) : (
          <Ionicons name="mic-outline" size={18} color={COLORS.textMuted} />
        )}
      </View>

      <Text style={styles.headerTitle}>{headerText}</Text>
      
      {dataToRender.length === 0 && query.length > 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="search-outline" size={56} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No results found</Text>
          <Text style={styles.emptySubtitle}>Try searching with different keywords</Text>
        </View>
      ) : (
        <FlatList
          data={dataToRender}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.searchItem} onPress={() => navigation.navigate('Details', { item })}>
              <Image source={{ uri: item.image }} style={styles.thumbnail} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemSubtitle}>Movie • 2023 • Drama</Text>
              </View>
              <View style={styles.playIcon}>
                <Ionicons name="play" size={16} color={COLORS.text} />
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 24,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '500',
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 18,
    letterSpacing: 0.3,
  },
  searchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  thumbnail: {
    width: 110,
    height: 68,
    backgroundColor: COLORS.card,
  },
  itemInfo: {
    flex: 1,
    paddingHorizontal: 14,
  },
  itemTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  itemSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  playIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(43,143,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -80,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
  },
  emptySubtitle: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 6,
  }
});
