import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../theme/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.3;
const CARD_HEIGHT = CARD_WIDTH * 1.5;

function SkeletonCard({ delay = 0 }: { delay?: number }) {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [shimmerAnim, delay]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.card}>
      <Animated.View style={[styles.shimmer, { opacity }]} />
      <View style={styles.titleBar} />
    </View>
  );
}

export function SkeletonRow() {
  return (
    <View style={styles.row}>
      <View style={styles.rowHeader}>
        <View style={styles.titleLine} />
      </View>
      <View style={styles.cardsRow}>
        {[0, 1, 2, 3].map(i => (
          <SkeletonCard key={i} delay={i * 150} />
        ))}
      </View>
    </View>
  );
}

export function SkeletonHero() {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(shimmerAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.5],
  });

  return (
    <View style={styles.hero}>
      <Animated.View style={[styles.heroShimmer, { opacity }]} />
      <View style={styles.heroBottom}>
        <View style={styles.heroTitle} />
        <View style={styles.heroTags} />
        <View style={styles.heroBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { marginTop: 28, paddingLeft: 16 },
  rowHeader: { marginBottom: 14 },
  titleLine: { width: 140, height: 18, borderRadius: 6, backgroundColor: COLORS.surfaceElevated },
  cardsRow: { flexDirection: 'row', gap: 10 },
  card: { width: CARD_WIDTH, height: CARD_HEIGHT, borderRadius: 12, backgroundColor: COLORS.surfaceElevated, overflow: 'hidden' },
  shimmer: { ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.glassHighlight },
  titleBar: { position: 'absolute', bottom: 10, left: 8, right: 8, height: 10, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.06)' },
  hero: { width: width, height: width * 1.25, backgroundColor: COLORS.surfaceElevated },
  heroShimmer: { ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.glassHighlight },
  heroBottom: { position: 'absolute', bottom: 40, left: 0, right: 0, alignItems: 'center', gap: 12 },
  heroTitle: { width: 200, height: 28, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.08)' },
  heroTags: { width: 160, height: 14, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.05)' },
  heroBtn: { width: 140, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.08)' },
});
