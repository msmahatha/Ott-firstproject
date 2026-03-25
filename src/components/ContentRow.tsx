import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Alert } from 'react-native';
import MovieCard from './MovieCard';
import { COLORS } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  title: string;
  data: any[];
  showMore?: boolean;
  size?: 'normal' | 'large';
};

export default function ContentRow({ title, data, showMore = true, size = 'normal' }: Props) {

  const handleSeeAll = () => {
    Alert.alert(title, `Showing all ${data.length} items in "${title}".\n\nFull category browsing coming soon!`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <View style={styles.accentBar} />
          <Text style={styles.title}>{title}</Text>
        </View>
        {showMore && (
          <Pressable style={styles.seeAllBtn} onPress={handleSeeAll}>
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.accent} />
          </Pressable>
        )}
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MovieCard item={item} isPremium={item.isPremium} size={size} />}
        contentContainerStyle={styles.listContainer}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 28 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 14 },
  titleGroup: { flexDirection: 'row', alignItems: 'center' },
  accentBar: { width: 3, height: 18, backgroundColor: COLORS.accent, borderRadius: 2, marginRight: 10 },
  title: { fontSize: 18, fontWeight: '800', color: COLORS.text, letterSpacing: 0.3 },
  seeAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  seeAllText: { color: COLORS.accent, fontSize: 13, fontWeight: '600' },
  listContainer: { paddingHorizontal: 16 },
});
