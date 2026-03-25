import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable, FlatList, Alert, Share } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../theme/colors';
import { MovieItem } from '../types';
import { useAppContext } from '../context/AppContext';
import { haptics } from '../utils/haptics';

const { width } = Dimensions.get('window');

type Props = {
  data: MovieItem[];
};

export default function HeroCarousel({ data }: Props) {
  const navigation = useNavigation<any>();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const { addToWatchlist, isInWatchlist } = useAppContext();

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % data.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setActiveIndex(nextIndex);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex, data.length]);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const handleWatchNow = (item: MovieItem) => {
    haptics.light();
    navigation.navigate('Details', { item });
  };

  const handleAddToWatchlist = (item: MovieItem) => {
    if (isInWatchlist(item.id)) {
      haptics.warning();
      Alert.alert('Already Added', `"${item.title}" is already in your watchlist`);
    } else {
      haptics.success();
      addToWatchlist(item);
      Alert.alert('Added! ✓', `"${item.title}" added to your watchlist`);
    }
  };

  const handleShare = async (item: MovieItem) => {
    haptics.selection();
    try {
      await Share.share({
        message: `Check out "${item.title}" on JioHotstar! 🎬🍿`,
        title: item.title,
      });
    } catch (e) {}
  };

  const renderItem = ({ item }: { item: MovieItem }) => {
    const inWatchlist = isInWatchlist(item.id);

    return (
      <Pressable onPress={() => handleWatchNow(item)}>
        <View style={styles.slide}>
          <Image source={{ uri: item.image }} style={styles.image} contentFit="cover" transition={400} />
          
          <LinearGradient
            colors={['transparent', 'rgba(10,12,16,0.7)', '#0A0C10']}
            style={styles.gradient}
          >
            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>
              
              {item.tags && (
                <View style={styles.tagsRow}>
                  {item.tags.map((tag, i) => (
                    <View key={i} style={styles.tagPill}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              )}

              {item.description && (
                <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
              )}
              
              <View style={styles.buttonRow}>
                <Pressable style={styles.watchButton} onPress={() => handleWatchNow(item)}>
                  <Ionicons name="play" size={18} color="#000" />
                  <Text style={styles.watchText}>Watch Now</Text>
                </Pressable>
                <Pressable 
                  style={[styles.addButton, inWatchlist && { backgroundColor: 'rgba(43,143,255,0.3)', borderColor: COLORS.accent }]} 
                  onPress={() => handleAddToWatchlist(item)}
                >
                  <Ionicons name={inWatchlist ? 'checkmark' : 'add'} size={22} color="white" />
                </Pressable>
                <Pressable style={styles.addButton} onPress={() => handleShare(item)}>
                  <Ionicons name="share-outline" size={18} color="white" />
                </Pressable>
              </View>
            </View>
          </LinearGradient>
        </View>
      </Pressable>
    );
  };

  return (
    <View>
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
      />
      
      <View style={styles.dotsContainer}>
        {data.map((_, i) => (
          <View key={i} style={[styles.dot, i === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { width: width, height: width * 1.25 },
  image: { width: '100%', height: '100%' },
  gradient: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '65%', justifyContent: 'flex-end', padding: 20 },
  content: { alignItems: 'center', marginBottom: 10 },
  title: { color: COLORS.text, fontSize: 32, fontWeight: '900', marginBottom: 12, textAlign: 'center', letterSpacing: 1.5, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  tagsRow: { flexDirection: 'row', gap: 6, marginBottom: 10, flexWrap: 'wrap', justifyContent: 'center' },
  tagPill: { backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  tagText: { color: COLORS.textSecondary, fontSize: 11, fontWeight: '600' },
  description: { color: COLORS.textMuted, fontSize: 13, textAlign: 'center', marginBottom: 16, paddingHorizontal: 10, lineHeight: 18 },
  buttonRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  watchButton: { backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 30, gap: 8, shadowColor: '#fff', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.2, shadowRadius: 12 },
  watchText: { color: '#000', fontWeight: '800', fontSize: 15, letterSpacing: 0.3 },
  addButton: { backgroundColor: 'rgba(255,255,255,0.15)', padding: 12, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: -20, marginBottom: 10 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)' },
  dotActive: { width: 20, backgroundColor: COLORS.accent, borderRadius: 3 },
});
