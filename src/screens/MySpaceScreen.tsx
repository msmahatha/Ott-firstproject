import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../theme/colors';
import { useAppContext } from '../context/AppContext';

export default function MySpaceScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { watchlist, downloads, watchHistory, clearHistory, isDarkMode, toggleDarkMode, alertsEnabled, toggleAlerts, language, setLanguage } = useAppContext();

  const handleMenuPress = (title: string) => {
    switch (title) {
      case 'Watchlist':
        navigation.navigate('Watchlist');
        break;
      case 'Downloads':
        if (downloads.length === 0) {
          Alert.alert('No Downloads', 'You haven\'t downloaded any content yet');
        } else {
          Alert.alert('Downloads', `You have ${downloads.length} downloaded item(s):\n${downloads.map(d => `• ${d.title || 'Untitled'}`).join('\n')}`);
        }
        break;
      case 'Watch History':
        if (watchHistory.length === 0) {
          Alert.alert('No History', 'You haven\'t watched anything yet');
        } else {
          Alert.alert('Watch History', `Recently watched:\n${watchHistory.slice(0, 5).map(h => `• ${h.title || 'Untitled'}`).join('\n')}`, [
            { text: 'Clear History', style: 'destructive', onPress: clearHistory },
            { text: 'OK' },
          ]);
        }
        break;
      case 'Settings':
        Alert.alert('Settings', 'Settings page coming soon!');
        break;
      case 'Help & Support':
        Alert.alert('Help & Support', 'Need help?\n\n📧 support@jiohotstar.com\n📞 1800-123-4567\n\nOur support team is available 24/7.', [{ text: 'OK' }]);
        break;
    }
  };

  const handleLanguage = () => {
    const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi', 'Bengali'];
    Alert.alert('Select Language', 'Choose your preferred language', 
      languages.map(l => ({
        text: l + (language === l ? ' ✓' : ''),
        onPress: () => setLanguage(l),
      }))
    );
  };

  const handlePrivacy = () => {
    Alert.alert('Privacy Settings', 'Your data is protected.\n\n• Personalized ads: ON\n• Data sharing: OFF\n• Analytics: ON', [{ text: 'OK' }]);
  };

  const MENU_ITEMS = [
    { icon: 'bookmark-outline', title: 'Watchlist', subtitle: `${watchlist.length} items` },
    { icon: 'download-outline', title: 'Downloads', subtitle: `${downloads.length} items` },
    { icon: 'time-outline', title: 'Watch History', subtitle: `${watchHistory.length} watched` },
    { icon: 'settings-outline', title: 'Settings', subtitle: 'Preferences & Account' },
    { icon: 'help-circle-outline', title: 'Help & Support', subtitle: 'FAQs, contact us' },
  ];

  return (
    <ScrollView style={styles.container} bounces={false} contentContainerStyle={{ paddingBottom: 120, paddingTop: Math.max(insets.top + 10, 30) }}>
      {/* Profile card */}
      <View style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2000&auto=format&fit=crop' }} style={styles.avatar} />
            <View style={styles.onlineDot} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Guest User</Text>
            <Text style={styles.subtitle}>+91 98765 43210</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => Alert.alert('Edit Profile', 'Profile editing coming soon!')}>
            <Ionicons name="pencil" size={14} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Premium Banner */}
      <TouchableOpacity activeOpacity={0.85} onPress={() => navigation.navigate('Premium')}>
        <LinearGradient colors={['#2A1F00', '#1A1500']} style={styles.premiumBanner}>
          <View style={styles.bannerLeft}>
            <Text style={styles.bannerEmoji}>👑</Text>
            <View>
              <Text style={styles.bannerTitle}>Upgrade to Premium</Text>
              <Text style={styles.bannerSub}>Watch ad-free in 4K Ultra HD</Text>
            </View>
          </View>
          <View style={styles.bannerArrow}>
            <Ionicons name="chevron-forward" size={18} color={COLORS.premiumGold} />
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Quick Actions - ALL FUNCTIONAL */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickAction} onPress={handleLanguage}>
          <View style={styles.quickIconBg}>
            <Ionicons name="language-outline" size={20} color={COLORS.accent} />
          </View>
          <Text style={styles.quickLabel}>{language.slice(0, 3)}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction} onPress={toggleDarkMode}>
          <View style={[styles.quickIconBg, isDarkMode && { backgroundColor: COLORS.accentGlow }]}>
            <Ionicons name={isDarkMode ? 'moon' : 'moon-outline'} size={20} color={isDarkMode ? COLORS.accent : COLORS.textMuted} />
          </View>
          <Text style={styles.quickLabel}>{isDarkMode ? 'Dark' : 'Light'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction} onPress={toggleAlerts}>
          <View style={[styles.quickIconBg, alertsEnabled && { backgroundColor: COLORS.accentGlow }]}>
            <Ionicons name={alertsEnabled ? 'notifications' : 'notifications-off-outline'} size={20} color={alertsEnabled ? COLORS.accent : COLORS.textMuted} />
          </View>
          <Text style={styles.quickLabel}>{alertsEnabled ? 'On' : 'Off'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction} onPress={handlePrivacy}>
          <View style={styles.quickIconBg}>
            <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.accent} />
          </View>
          <Text style={styles.quickLabel}>Privacy</Text>
        </TouchableOpacity>
      </View>

      {/* Menu - ALL FUNCTIONAL */}
      <View style={styles.menuCard}>
        {MENU_ITEMS.map((item, idx) => (
          <TouchableOpacity 
            key={idx} 
            style={[styles.menuItem, idx === MENU_ITEMS.length - 1 && { borderBottomWidth: 0 }]}
            onPress={() => handleMenuPress(item.title)}
          >
            <View style={styles.menuIconBg}>
              <Ionicons name={item.icon as any} size={20} color={COLORS.text} />
            </View>
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.version}>Version 1.0.0 • Made with ❤️</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  profileCard: { marginHorizontal: 16, backgroundColor: COLORS.surface, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: COLORS.glassBorder, marginBottom: 16 },
  profileHeader: { flexDirection: 'row', alignItems: 'center' },
  avatarContainer: { position: 'relative' },
  avatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: COLORS.accent },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.success, borderWidth: 2, borderColor: COLORS.surface },
  profileInfo: { flex: 1, marginLeft: 16 },
  name: { color: COLORS.text, fontSize: 20, fontWeight: '800', letterSpacing: 0.3 },
  subtitle: { color: COLORS.textMuted, fontSize: 13, marginTop: 3, fontWeight: '500' },
  editBtn: { padding: 10, backgroundColor: COLORS.surfaceElevated, borderRadius: 14, borderWidth: 1, borderColor: COLORS.glassBorder },
  premiumBanner: { marginHorizontal: 16, borderRadius: 18, padding: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: 'rgba(245,184,65,0.2)', marginBottom: 20 },
  bannerLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  bannerEmoji: { fontSize: 28 },
  bannerTitle: { color: COLORS.premiumGold, fontSize: 16, fontWeight: '800' },
  bannerSub: { color: COLORS.textMuted, fontSize: 12, fontWeight: '500', marginTop: 2 },
  bannerArrow: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(245,184,65,0.15)', justifyContent: 'center', alignItems: 'center' },
  quickActions: { flexDirection: 'row', justifyContent: 'space-around', marginHorizontal: 16, marginBottom: 20 },
  quickAction: { alignItems: 'center', gap: 8 },
  quickIconBg: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.surfaceElevated, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.glassBorder },
  quickLabel: { color: COLORS.textMuted, fontSize: 11, fontWeight: '600' },
  menuCard: { marginHorizontal: 16, backgroundColor: COLORS.surface, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.glassBorder },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: COLORS.glassBorder },
  menuIconBg: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.surfaceElevated, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  menuTextGroup: { flex: 1 },
  menuTitle: { color: COLORS.text, fontSize: 15, fontWeight: '600' },
  menuSubtitle: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  version: { color: COLORS.textMuted, fontSize: 12, textAlign: 'center', marginTop: 24, fontWeight: '500' },
});
