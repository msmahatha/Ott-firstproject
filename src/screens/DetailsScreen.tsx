import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, NativeSyntheticEvent, NativeScrollEvent, Alert, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useNavigation, useRoute } from '@react-navigation/native';
import ContentRow from '../components/ContentRow';
import VideoPlayer from '../components/VideoPlayer';
import { useAppContext } from '../context/AppContext';
import { MOCK_DATA_TRENDING } from '../data/mockData';

const { width } = Dimensions.get('window');

const MORE_LIKE_THIS = [
  { id: 'm1', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2825&auto=format&fit=crop', title: 'Avatar' },
  { id: 'm2', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop', title: 'Interstellar' },
  { id: 'm3', image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2574&auto=format&fit=crop', title: 'Dark Knight' },
  { id: 'm4', image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=2574&auto=format&fit=crop', title: 'Inception' },
];

const VIDEO_URI = 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4';
const TABS = ['Episodes', 'Trailers', 'Similar'];

export default function DetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const item = (route.params as any)?.item || MORE_LIKE_THIS[0];
  
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, addToHistory, addToDownloads, isDownloaded, toggleLike, isLiked } = useAppContext();
  
  const [isMiniPlayer, setIsMiniPlayer] = useState(false);
  const [showMiniPlayer, setShowMiniPlayer] = useState(false);
  const [activeTab, setActiveTab] = useState('Episodes');
  const playerThreshold = width * 0.56;

  const inWatchlist = isInWatchlist(item.id);
  const downloaded = isDownloaded(item.id);
  const liked = isLiked(item.id);

  // Track watch history when entering the screen
  React.useEffect(() => {
    addToHistory(item);
  }, [item.id]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    if (scrollY > playerThreshold && !isMiniPlayer) {
      setIsMiniPlayer(true);
      setShowMiniPlayer(true);
    } else if (scrollY <= playerThreshold && isMiniPlayer) {
      setIsMiniPlayer(false);
      setShowMiniPlayer(false);
    }
  };

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(item.id);
      Alert.alert('Removed', `${item.title || 'Item'} removed from watchlist`);
    } else {
      addToWatchlist(item);
      Alert.alert('Added! ✓', `${item.title || 'Item'} added to your watchlist`);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out "${item.title}" on JioHotstar! 🎬`,
        title: item.title,
      });
    } catch (e) {}
  };

  const handleDownload = () => {
    if (downloaded) {
      Alert.alert('Already Downloaded', 'This title is already in your downloads');
    } else {
      addToDownloads(item);
      Alert.alert('Download Started ↓', `"${item.title || 'Movie'}" will be available offline soon`);
    }
  };

  const handleRate = () => {
    toggleLike(item.id);
    Alert.alert(liked ? 'Rating Removed' : 'Liked! 👍', liked ? 'You removed your rating' : `You liked "${item.title}"`);
  };

  // Tab content
  const getTabContent = () => {
    switch (activeTab) {
      case 'Trailers':
        return <ContentRow title="Official Trailers" data={MORE_LIKE_THIS.slice(0, 2)} showMore={false} />;
      case 'Similar':
        return <ContentRow title="Similar Movies" data={MOCK_DATA_TRENDING} showMore={false} />;
      default:
        return <ContentRow title="More Like This" data={MORE_LIKE_THIS} showMore={false} />;
    }
  };

  return (
    <View style={styles.container}>
      {!isMiniPlayer && (
        <VideoPlayer
          uri={VIDEO_URI}
          posterUri={item.image}
          onBack={() => navigation.goBack()}
          onToggleMini={() => { setIsMiniPlayer(true); setShowMiniPlayer(true); }}
        />
      )}

      {showMiniPlayer && isMiniPlayer && (
        <VideoPlayer
          uri={VIDEO_URI}
          isMini
          onExpandMini={() => { setIsMiniPlayer(false); setShowMiniPlayer(false); }}
          onCloseMini={() => { setShowMiniPlayer(false); setIsMiniPlayer(false); }}
        />
      )}

      <ScrollView 
        contentContainerStyle={styles.content} 
        bounces={false} 
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {isMiniPlayer && <View style={{ height: playerThreshold }} />}

        <Text style={styles.title}>{item.title || 'Incredible Journey'}</Text>
        
        <View style={styles.metaRow}>
          <View style={styles.metaPill}><Text style={styles.metaPillText}>2023</Text></View>
          <View style={styles.metaPill}><Text style={styles.metaPillText}>2h 15m</Text></View>
          <View style={styles.metaPill}><Text style={styles.metaPillText}>U/A 13+</Text></View>
          <View style={[styles.metaPill, styles.metaPillHighlight]}><Text style={styles.metaPillTextHighlight}>4K</Text></View>
          <View style={[styles.metaPill, styles.metaPillHighlight]}><Text style={styles.metaPillTextHighlight}>HDR</Text></View>
        </View>
        
        <TouchableOpacity style={styles.playBtn}>
          <Ionicons name="play" size={18} color="black" />
          <Text style={styles.playBtnText}>Watch Now</Text>
        </TouchableOpacity>

        <Text style={styles.description}>
          {item.description || 'An epic journey unfolds as our hero discovers a hidden world beyond imagination. Betrayal, love, and destiny collide in this breathtaking cinematic masterpiece.'}
        </Text>

        {/* Functional Tab Switcher */}
        <View style={styles.episodeRow}>
          {TABS.map(tab => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabBtnText, activeTab === tab && styles.tabBtnTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Functional Action Buttons */}
        <View style={styles.actionsRow}>
          <ActionButton 
            icon={inWatchlist ? 'checkmark-circle' : 'add-outline'} 
            label={inWatchlist ? 'Added' : 'Watchlist'}
            active={inWatchlist}
            onPress={handleWatchlistToggle} 
          />
          <ActionButton icon="share-social-outline" label="Share" onPress={handleShare} />
          <ActionButton 
            icon={downloaded ? 'checkmark-done-outline' : 'download-outline'} 
            label={downloaded ? 'Downloaded' : 'Download'}
            active={downloaded}
            onPress={handleDownload} 
          />
          <ActionButton 
            icon={liked ? 'thumbs-up' : 'thumbs-up-outline'} 
            label={liked ? 'Liked' : 'Rate'}
            active={liked}
            onPress={handleRate} 
          />
        </View>

        <View style={styles.castSection}>
          <Text style={styles.sectionTitle}>Cast & Crew</Text>
          <Text style={styles.castText}>Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang</Text>
        </View>

        <View style={styles.moreLikeWrapper}>
          {getTabContent()}
        </View>
        
        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

function ActionButton({ icon, label, onPress, active }: { icon: string; label: string; onPress?: () => void; active?: boolean }) {
  return (
    <TouchableOpacity style={styles.actionItem} onPress={onPress}>
      <View style={[styles.actionIconBg, active && styles.actionIconBgActive]}>
        <Ionicons name={icon as any} size={22} color={active ? COLORS.accent : COLORS.text} />
      </View>
      <Text style={[styles.actionText, active && { color: COLORS.accent }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20 },
  title: { color: COLORS.text, fontSize: 26, fontWeight: '900', marginBottom: 10, letterSpacing: 0.3 },
  metaRow: { flexDirection: 'row', gap: 8, marginBottom: 18, flexWrap: 'wrap' },
  metaPill: { backgroundColor: COLORS.surfaceElevated, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8, borderWidth: 1, borderColor: COLORS.glassBorder },
  metaPillText: { color: COLORS.textMuted, fontSize: 12, fontWeight: '600' },
  metaPillHighlight: { backgroundColor: COLORS.accentGlow, borderColor: COLORS.accent },
  metaPillTextHighlight: { color: COLORS.accent, fontSize: 12, fontWeight: '800' },
  playBtn: { backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 14, marginBottom: 18, gap: 8 },
  playBtnText: { color: 'black', fontSize: 16, fontWeight: '800' },
  description: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22, marginBottom: 20 },
  episodeRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  tabBtn: { paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20, backgroundColor: COLORS.surfaceElevated, borderWidth: 1, borderColor: COLORS.glassBorder },
  tabBtnActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  tabBtnText: { color: COLORS.textMuted, fontSize: 13, fontWeight: '700' },
  tabBtnTextActive: { color: COLORS.text },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 24 },
  actionItem: { alignItems: 'center', gap: 8 },
  actionIconBg: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.surfaceElevated, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.glassBorder },
  actionIconBgActive: { backgroundColor: COLORS.accentGlow, borderColor: COLORS.accent },
  actionText: { color: COLORS.textMuted, fontSize: 11, fontWeight: '600' },
  castSection: { marginBottom: 10 },
  sectionTitle: { color: COLORS.text, fontSize: 16, fontWeight: '800', marginBottom: 8 },
  castText: { color: COLORS.textMuted, fontSize: 13, lineHeight: 20 },
  moreLikeWrapper: { marginLeft: -20, width: width },
});
