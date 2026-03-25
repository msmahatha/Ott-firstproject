import React from 'react';
import { View, Image, StyleSheet, Pressable, Text, Animated, Alert, Platform } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../theme/colors';
import { useAppContext } from '../context/AppContext';
import { haptics } from '../utils/haptics';

interface HeaderProps {
  scrollY?: Animated.Value;
}

export default function Header({ scrollY }: HeaderProps) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { alertsEnabled } = useAppContext();

  const bgOpacity = scrollY 
    ? scrollY.interpolate({
        inputRange: [0, 120],
        outputRange: [0.4, 0.97],
        extrapolate: 'clamp',
      })
    : 0.85;

  const handleSubscribe = () => {
    haptics.light();
    navigation.navigate('Premium');
  };

  const handleCast = () => {
    haptics.selection();
    Alert.alert('Cast', 'Looking for devices...\n\nNo casting devices found nearby.\nMake sure your TV is on the same Wi-Fi network.', [{ text: 'OK' }]);
  };

  const handleNotifications = () => {
    haptics.light();
    Alert.alert('Notifications', 'You have no new notifications.', [
      { text: 'Settings', onPress: () => navigation.navigate('MySpace') },
      { text: 'OK' },
    ]);
  };

  const handleProfile = () => {
    haptics.selection();
    navigation.navigate('MySpace');
  };

  const useBlur = Platform.OS === 'ios';

  return (
    <Animated.View style={[
      styles.container, 
      { top: Math.max(insets.top, 10) }
    ]}>
      {/* Blur or fallback background */}
      {useBlur ? (
        <BlurView intensity={60} tint="dark" style={[StyleSheet.absoluteFillObject, { borderRadius: 28 }]} />
      ) : (
        <Animated.View style={[
          StyleSheet.absoluteFillObject,
          { 
            backgroundColor: COLORS.surface,
            opacity: bgOpacity,
            borderRadius: 28,
          }
        ]} />
      )}

      <View style={styles.highlight} />

      <View style={styles.left}>
        <LinearGradient colors={['#2B8FFF', '#1A5FCC']} style={styles.logoBg}>
          <Text style={styles.logoText}>JH</Text>
        </LinearGradient>
        <Pressable style={styles.subscribeBtn} onPress={handleSubscribe}>
          <Text style={styles.subscribeText}>Subscribe</Text>
        </Pressable>
      </View>
      
      <View style={styles.right}>
        <Pressable style={styles.iconBtn} onPress={handleCast}>
          <MaterialIcons name="cast" size={22} color={COLORS.textSecondary} />
        </Pressable>
        <Pressable style={styles.iconBtn} onPress={handleNotifications}>
          <View>
            <Ionicons name="notifications-outline" size={22} color={COLORS.textSecondary} />
            {alertsEnabled && <View style={styles.notifDot} />}
          </View>
        </Pressable>
        <Pressable style={styles.profileBtn} onPress={handleProfile}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2000&auto=format&fit=crop' }} style={styles.avatar} />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignSelf: 'center',
    width: '92%',
    zIndex: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    overflow: 'hidden',
    backgroundColor: 'rgba(18,21,28,0.5)',
  },
  highlight: { position: 'absolute', top: 0, left: 20, right: 20, height: 1, backgroundColor: 'rgba(255,255,255,0.06)' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10, zIndex: 1 },
  logoBg: { width: 32, height: 32, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  logoText: { color: '#fff', fontSize: 12, fontWeight: '900', letterSpacing: 0.5 },
  subscribeBtn: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.premiumGold, backgroundColor: COLORS.premiumGoldGlow },
  subscribeText: { color: COLORS.premiumGold, fontSize: 11, fontWeight: '800', letterSpacing: 0.3 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 16, zIndex: 1 },
  iconBtn: { padding: 4 },
  profileBtn: { padding: 2 },
  avatar: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: COLORS.accent },
  notifDot: { position: 'absolute', top: -1, right: -1, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.liveRed, borderWidth: 1.5, borderColor: COLORS.surface },
});
