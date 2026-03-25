import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Animated, ScrollView, TouchableOpacity, Text, RefreshControl } from 'react-native';
import Header from '../components/Header';
import HeroCarousel from '../components/HeroCarousel';
import ContentRow from '../components/ContentRow';
import { SkeletonRow, SkeletonHero } from '../components/SkeletonLoader';
import { COLORS } from '../theme/colors';
import { useAppContext } from '../context/AppContext';
import { HERO_DATA, MOCK_DATA_TRENDING, MOCK_DATA_RELEASES, MOCK_DATA_POPULAR, CATEGORIES } from '../data/mockData';

export default function HomeScreen() {
  const scrollY = React.useRef(new Animated.Value(0)).current;
  const { activeCategory, setActiveCategory, watchHistory } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Simulate initial loading
  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setIsLoading(true);
    setTimeout(() => {
      setRefreshing(false);
      setIsLoading(false);
    }, 1500);
  }, []);

  return (
    <View style={styles.container}>
      <Header scrollY={scrollY} />
      
      <Animated.ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        bounces={true}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor={COLORS.accent} 
            colors={[COLORS.accent]}
            progressBackgroundColor={COLORS.surface}
          />
        }
      >
        {isLoading ? (
          <>
            <SkeletonHero />
            <View style={styles.contentOverlay}>
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
            </View>
          </>
        ) : (
          <>
            <HeroCarousel data={HERO_DATA} />
            
            <View style={styles.contentOverlay}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
                {CATEGORIES.map((cat, idx) => (
                  <TouchableOpacity 
                    key={idx} 
                    style={[styles.pill, activeCategory === cat && styles.pillActive]}
                    onPress={() => setActiveCategory(cat)}
                  >
                    <Text style={[styles.pillText, activeCategory === cat && styles.pillTextActive]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ContentRow title="Trending in India" data={MOCK_DATA_TRENDING} size="large" />
              <ContentRow title="Latest Releases" data={MOCK_DATA_RELEASES} />
              <ContentRow title="Popular Shows" data={MOCK_DATA_POPULAR} />
              
              {watchHistory.length > 0 && (
                <ContentRow title="Continue Watching" data={watchHistory.slice(0, 5)} size="large" />
              )}
              
              <ContentRow title="Because You Watched" data={[...MOCK_DATA_TRENDING].reverse()} />
              
              <View style={{ height: 100 }} />
            </View>
          </>
        )}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 20 },
  contentOverlay: { marginTop: -30 },
  categoriesContainer: { paddingHorizontal: 16, marginBottom: 10, gap: 8 },
  pill: { backgroundColor: COLORS.glassHighlight, paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20, borderWidth: 1, borderColor: COLORS.glassBorder },
  pillActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  pillText: { color: COLORS.textMuted, fontSize: 13, fontWeight: '700', letterSpacing: 0.3 },
  pillTextActive: { color: COLORS.text },
});
