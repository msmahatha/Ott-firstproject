import React, { useState, useCallback } from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import Header from '../components/Header';
import HeroCarousel from '../components/HeroCarousel';
import ContentRow from '../components/ContentRow';
import { SkeletonRow, SkeletonHero } from '../components/SkeletonLoader';
import { COLORS } from '../theme/colors';
import { MOCK_DATA_POPULAR } from '../data/mockData';
import { MovieItem } from '../types';

const SPORTS_HERO: MovieItem[] = [
  {
    id: 's1',
    image: 'https://images.unsplash.com/photo-1540324155970-143aa31e5f86?q=80&w=2000&auto=format&fit=crop',
    title: 'IND vs PAK',
    tags: ['ICC T20', '🔴 LIVE', 'Cricket'],
    description: 'The biggest rivalry in cricket returns! Watch the live action now.',
  },
];

const LIVE_MATCHES: MovieItem[] = [
  { id: 'l1', image: 'https://images.unsplash.com/photo-1508344928928-7137b2f3dd06?q=80&w=2670&auto=format&fit=crop', isPremium: true, title: 'IPL 2024' },
  { id: 'l2', image: 'https://images.unsplash.com/photo-1518605368461-1e1296223ebd?q=80&w=2000&auto=format&fit=crop', title: 'Premier League' },
  { id: 'l3', image: 'https://images.unsplash.com/photo-1461896836934-ffe607fa8211?q=80&w=2670&auto=format&fit=crop', isPremium: true, title: 'Olympics' },
  { id: 'l4', image: 'https://images.unsplash.com/photo-1598816922250-9ec87db4e7a2?q=80&w=2670&auto=format&fit=crop', title: 'F1 Racing' },
];

const SPORTS_CATEGORIES = ['All', 'Cricket', 'Football', 'Tennis', 'F1', 'Hockey'];

export default function SportsScreen() {
  const [activeSport, setActiveSport] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setIsLoading(true);
    setTimeout(() => { setRefreshing(false); setIsLoading(false); }, 1500);
  }, []);

  const filteredMatches = activeSport === 'All' 
    ? LIVE_MATCHES 
    : LIVE_MATCHES.filter(m => m.title?.toLowerCase().includes(activeSport.toLowerCase()));

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false} 
        bounces={true}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.accent} colors={[COLORS.accent]} progressBackgroundColor={COLORS.surface} />
        }
      >
        {isLoading ? (
          <>
            <SkeletonHero />
            <View style={styles.rowsContainer}>
              <SkeletonRow />
              <SkeletonRow />
            </View>
          </>
        ) : (
          <>
            <HeroCarousel data={SPORTS_HERO} />
            <View style={styles.rowsContainer}>
              <View style={styles.liveSection}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE NOW</Text>
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesRow}>
                {SPORTS_CATEGORIES.map((cat, i) => (
                  <TouchableOpacity 
                    key={i} 
                    style={[styles.sportPill, activeSport === cat && styles.sportPillActive]}
                    onPress={() => setActiveSport(cat)}
                  >
                    <Text style={[styles.sportPillText, activeSport === cat && styles.sportPillTextActive]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ContentRow title="Live Matches" data={filteredMatches.length > 0 ? filteredMatches : LIVE_MATCHES} size="large" />
              <ContentRow title="Highlights" data={[...LIVE_MATCHES].reverse()} />
              <ContentRow title="Upcoming" data={MOCK_DATA_POPULAR} />
              <View style={{ height: 100 }} />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 20 },
  rowsContainer: { marginTop: -30 },
  liveSection: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginBottom: 14 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.liveRed, shadowColor: COLORS.liveRed, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 6 },
  liveText: { color: COLORS.liveRed, fontSize: 13, fontWeight: '900', letterSpacing: 1.5 },
  categoriesRow: { paddingHorizontal: 16, gap: 8, marginBottom: 10 },
  sportPill: { backgroundColor: COLORS.glassHighlight, paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20, borderWidth: 1, borderColor: COLORS.glassBorder },
  sportPillActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  sportPillText: { color: COLORS.textMuted, fontSize: 13, fontWeight: '700' },
  sportPillTextActive: { color: COLORS.text },
});
