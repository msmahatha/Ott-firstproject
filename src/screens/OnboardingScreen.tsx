import React, { useRef, useState } from 'react';
import { 
  View, Text, StyleSheet, Dimensions, Pressable, Animated, FlatList 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import { haptics } from '../utils/haptics';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    icon: '🎬',
    title: 'Welcome to JioHotstar',
    subtitle: 'Stream unlimited movies, shows, and live sports',
    color: '#2B8FFF',
  },
  {
    icon: '⚡',
    title: 'Watch Anywhere',
    subtitle: 'Download content and watch offline. Anytime, anywhere.',
    color: '#F5B841',
  },
  {
    icon: '👑',
    title: 'Go Premium',
    subtitle: 'Ad-free 4K streaming with Dolby Atmos audio',
    color: '#A855F7',
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    haptics.light();
    if (activeIndex === SLIDES.length - 1) { 
      handleComplete();
    } else {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    }
  };

  const handleSkip = () => {
    haptics.selection();
    handleComplete();
  };

  const handleComplete = async () => {
    await AsyncStorage.setItem('@jh_onboarded', 'true');
    onComplete();
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const renderSlide = ({ item, index }: { item: typeof SLIDES[0]; index: number }) => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    
    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.7, 1, 0.7],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.4, 1, 0.4],
      extrapolate: 'clamp',
    });

    return (
      <View style={styles.slide}>
        <Animated.View style={[styles.iconContainer, { transform: [{ scale }], opacity }]}>
          <View style={[styles.iconCircle, { shadowColor: item.color }]}>
            <Text style={styles.iconEmoji}>{item.icon}</Text>
          </View>
        </Animated.View>
        <Animated.View style={{ opacity }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </Animated.View>
      </View>
    );
  };

  const isLast = activeIndex === SLIDES.length - 1;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, '#0E1218', COLORS.background]}
        style={StyleSheet.absoluteFill}
      />

      {/* Skip */}
      <Pressable style={styles.skipBtn} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </Pressable>

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={renderSlide}
        keyExtractor={(_, i) => String(i)}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        scrollEventThrottle={16}
        style={styles.flatList}
      />

      {/* Bottom */}
      <View style={styles.bottom}>
        {/* Dots */}
        <View style={styles.dotsRow}>
          {SLIDES.map((slide, i) => {
            const dotWidth = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [8, 28, 8],
              extrapolate: 'clamp',
            });
            const dotOpacity = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={i}
                style={[
                  styles.dot,
                  { 
                    width: dotWidth, 
                    opacity: dotOpacity,
                    backgroundColor: slide.color,
                  }
                ]}
              />
            );
          })}
        </View>

        {/* Action Button */}
        <Pressable onPress={handleNext}>
          <LinearGradient
            colors={isLast ? ['#2B8FFF', '#1A5FCC'] : ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.06)']}
            style={styles.actionBtn}
          >
            <Text style={[styles.actionText, isLast && { color: '#fff' }]}>
              {isLast ? 'Get Started' : 'Next'}
            </Text>
            <Ionicons 
              name={isLast ? 'checkmark-circle' : 'arrow-forward'} 
              size={20} 
              color={isLast ? '#fff' : COLORS.textSecondary} 
            />
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  skipBtn: { position: 'absolute', top: 60, right: 24, zIndex: 10, padding: 8 },
  skipText: { color: COLORS.textMuted, fontSize: 15, fontWeight: '600' },
  flatList: { flex: 1 },
  slide: { width, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  iconContainer: { marginBottom: 40 },
  iconCircle: { 
    width: 120, height: 120, borderRadius: 60, 
    backgroundColor: 'rgba(255,255,255,0.06)', 
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
    shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 30,
  },
  iconEmoji: { fontSize: 52 },
  title: { color: COLORS.text, fontSize: 28, fontWeight: '900', textAlign: 'center', marginBottom: 14, letterSpacing: 0.5 },
  subtitle: { color: COLORS.textMuted, fontSize: 16, textAlign: 'center', lineHeight: 24, fontWeight: '500' },
  bottom: { paddingBottom: 50, paddingHorizontal: 24, gap: 28, alignItems: 'center' },
  dotsRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 36, paddingVertical: 16, borderRadius: 28, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  actionText: { color: COLORS.textSecondary, fontSize: 16, fontWeight: '700' },
});
