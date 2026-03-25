import React from 'react';
import { View, StyleSheet, Pressable, Text, Dimensions, Alert } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { useAppContext } from '../context/AppContext';
import { haptics } from '../utils/haptics';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.3;
const CARD_HEIGHT = CARD_WIDTH * 1.5;

type Props = {
  item: {
    id: string;
    image: string;
    title?: string;
    isPremium?: boolean;
  };
  isPremium?: boolean;
  size?: 'normal' | 'large';
};

export default function MovieCard({ item, isPremium, size = 'normal' }: Props) {
  const navigation = useNavigation<any>();
  const { addToWatchlist, isInWatchlist } = useAppContext();
  const cardW = size === 'large' ? CARD_WIDTH * 1.15 : CARD_WIDTH;
  const cardH = size === 'large' ? CARD_HEIGHT * 1.1 : CARD_HEIGHT;

  const handleLongPress = () => {
    haptics.medium();
    const inWatchlist = isInWatchlist(item.id);
    Alert.alert(
      item.title || 'Movie',
      inWatchlist ? 'Already in your watchlist' : 'Quick Actions',
      [
        { text: inWatchlist ? 'In Watchlist ✓' : 'Add to Watchlist', onPress: () => { if (!inWatchlist) { addToWatchlist(item as any); haptics.success(); } } },
        { text: 'Watch Now', onPress: () => navigation.navigate('Details', { item }) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <Pressable 
      style={[styles.container, { width: cardW, height: cardH }]} 
      onPress={() => { haptics.light(); navigation.navigate('Details', { item }); }}
      onLongPress={handleLongPress}
    >
      <Image source={{ uri: item.image }} style={styles.image} contentFit="cover" transition={300} />
      
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.85)']}
        style={styles.bottomGradient}
      >
        {item.title && (
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        )}
      </LinearGradient>

      {(isPremium || item.isPremium) && (
        <LinearGradient
          colors={['#F5B841', '#D49A2A']}
          start={{x: 0, y: 0}} end={{x: 1, y: 0}}
          style={styles.premiumBadge}
        >
          <Text style={styles.premiumText}>★</Text>
        </LinearGradient>
      )}

      <View style={styles.borderOverlay} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { marginRight: 10, borderRadius: 12, overflow: 'hidden', backgroundColor: COLORS.card },
  image: { width: '100%', height: '100%' },
  bottomGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', justifyContent: 'flex-end', paddingHorizontal: 8, paddingBottom: 8 },
  title: { color: COLORS.text, fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
  premiumBadge: { position: 'absolute', top: 6, left: 6, width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#F5B841', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.6, shadowRadius: 4 },
  premiumText: { color: '#000', fontSize: 10, fontWeight: 'bold' },
  borderOverlay: { ...StyleSheet.absoluteFillObject, borderRadius: 12, borderWidth: 1, borderColor: COLORS.glassBorder },
});
