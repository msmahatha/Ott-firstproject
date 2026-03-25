import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAppContext } from '../context/AppContext';
import { COLORS } from '../theme/colors';
import { MovieItem } from '../types';

export default function WatchlistScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { watchlist, removeFromWatchlist } = useAppContext();

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('MainTabs');
    }
  };

  const renderItem = ({ item }: { item: MovieItem }) => (
    <Pressable 
      style={styles.card} 
      onPress={() => navigation.navigate('Details', { item })}
    >
      <Image source={{ uri: item.image }} style={styles.thumbnail} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title || 'Untitled'}</Text>
        <Text style={styles.subtitle}>Movie • Added to watchlist</Text>
      </View>
      <Pressable onPress={() => removeFromWatchlist(item.id)} style={styles.removeBtn}>
        <Ionicons name="trash-outline" size={18} color={COLORS.liveRed} />
      </Pressable>
    </Pressable>
  );

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 20) }]}>
      <View style={styles.header}>
        <Pressable onPress={goBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.text} />
        </Pressable>
        <Text style={styles.headerTitle}>My Watchlist</Text>
        <View style={{ width: 40 }} />
      </View>

      {watchlist.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="bookmark-outline" size={64} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>Your watchlist is empty</Text>
          <Text style={styles.emptySubtitle}>Tap the + button on any movie to add it here</Text>
        </View>
      ) : (
        <FlatList
          data={watchlist}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 16 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 20 },
  backBtn: { padding: 8, backgroundColor: COLORS.surfaceElevated, borderRadius: 14, borderWidth: 1, borderColor: COLORS.glassBorder },
  headerTitle: { color: COLORS.text, fontSize: 20, fontWeight: '800' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.glassBorder, marginBottom: 12 },
  thumbnail: { width: 110, height: 70, backgroundColor: COLORS.card },
  info: { flex: 1, paddingHorizontal: 14 },
  title: { color: COLORS.text, fontSize: 15, fontWeight: '700', marginBottom: 4 },
  subtitle: { color: COLORS.textMuted, fontSize: 12 },
  removeBtn: { padding: 14 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: -60 },
  emptyTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700', marginTop: 16 },
  emptySubtitle: { color: COLORS.textMuted, fontSize: 14, marginTop: 6, textAlign: 'center', paddingHorizontal: 40 },
});
