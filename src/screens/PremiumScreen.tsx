import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';

const PLANS = [
  {
    id: 'super',
    title: 'Super',
    price: '₹899',
    period: '/Year',
    resolution: 'Full HD (1080p)',
    devices: '2 Devices',
    audio: 'Dolby Atmos',
    ads: 'Limited Ads',
    gradient: ['#1A6FE0', '#0B3D8F'],
    icon: '⚡',
  },
  {
    id: 'premium',
    title: 'Premium',
    price: '₹1,499',
    period: '/Year',
    resolution: '4K Ultra HD (2160p)',
    devices: '4 Devices',
    audio: 'Dolby Atmos + Vision',
    ads: 'No Ads',
    gradient: ['#D4A12A', '#8B6914'],
    icon: '👑',
    recommended: true,
  }
];

const FEATURES = [
  { icon: 'checkmark-circle', text: 'All content from 9 languages' },
  { icon: 'checkmark-circle', text: 'Watch on TV, Mobile & Laptop' },
  { icon: 'checkmark-circle', text: 'Live sports & exclusive originals' },
  { icon: 'checkmark-circle', text: 'Cancel anytime' },
];

export default function PremiumScreen() {
  const insets = useSafeAreaInsets();

  const handleSubscribe = (plan: typeof PLANS[0]) => {
    Alert.alert(
      `Subscribe to ${plan.title}?`,
      `You'll get:\n• ${plan.resolution}\n• ${plan.devices}\n• ${plan.audio}\n• ${plan.ads}\n\nPrice: ${plan.price}${plan.period}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: `Start ${plan.title}`, onPress: () => {
          Alert.alert('🎉 Subscribed!', `Welcome to JioHotstar ${plan.title}!\nEnjoy unlimited entertainment.`);
        }},
      ]
    );
  };

  return (
    <ScrollView style={styles.container} bounces={false} contentContainerStyle={{ paddingBottom: 120 }}>
      <LinearGradient colors={['#1A2744', '#0A0C10']} style={[styles.hero, { paddingTop: Math.max(insets.top + 20, 40) }]}>
        <Text style={styles.crownEmoji}>👑</Text>
        <Text style={styles.heroTitle}>Go Premium</Text>
        <Text style={styles.heroSubtitle}>Unlimited entertainment,{'\n'}zero interruptions</Text>

        <View style={styles.featuresList}>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <Ionicons name={f.icon as any} size={18} color={COLORS.success} />
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      <View style={styles.cardsContainer}>
        {PLANS.map((plan) => (
          <View key={plan.id} style={styles.cardWrapper}>
            {plan.recommended && (
              <LinearGradient colors={['#F5B841', '#D49A2A']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.recommendedBadge}>
                <Text style={styles.recommendedText}>RECOMMENDED</Text>
              </LinearGradient>
            )}
            <LinearGradient colors={plan.gradient as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.planCard, plan.recommended && styles.planCardRecommended]}>
              <View style={styles.planHeader}>
                <View>
                  <Text style={styles.planIcon}>{plan.icon}</Text>
                  <Text style={styles.planTitle}>{plan.title}</Text>
                </View>
                <View style={styles.priceGroup}>
                  <Text style={styles.planPrice}>{plan.price}</Text>
                  <Text style={styles.planPeriod}>{plan.period}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.planFeatures}>
                <PlanFeature icon="tv-outline" text={plan.resolution} />
                <PlanFeature icon="laptop-outline" text={plan.devices} />
                <PlanFeature icon="volume-high-outline" text={plan.audio} />
                <PlanFeature icon="eye-off-outline" text={plan.ads} />
              </View>

              <TouchableOpacity style={styles.subscribeBtn} onPress={() => handleSubscribe(plan)}>
                <Text style={styles.subscribeBtnText}>Start {plan.title}</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function PlanFeature({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.planFeatureRow}>
      <Ionicons name={icon as any} size={16} color="rgba(255,255,255,0.8)" />
      <Text style={styles.planFeatureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: { alignItems: 'center', paddingHorizontal: 20, paddingBottom: 30 },
  crownEmoji: { fontSize: 48, marginBottom: 12 },
  heroTitle: { color: COLORS.text, fontSize: 32, fontWeight: '900', letterSpacing: 1 },
  heroSubtitle: { color: COLORS.textSecondary, fontSize: 16, textAlign: 'center', marginTop: 8, lineHeight: 24 },
  featuresList: { marginTop: 24, gap: 10, alignSelf: 'flex-start', width: '100%' },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureText: { color: COLORS.textSecondary, fontSize: 14, fontWeight: '500' },
  cardsContainer: { paddingHorizontal: 16, paddingTop: 10, gap: 24 },
  cardWrapper: { position: 'relative' },
  recommendedBadge: { position: 'absolute', top: -12, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 5, borderRadius: 12, zIndex: 10 },
  recommendedText: { color: '#000', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  planCard: { borderRadius: 20, padding: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  planCardRecommended: { borderColor: 'rgba(245,184,65,0.3)' },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  planIcon: { fontSize: 28, marginBottom: 4 },
  planTitle: { color: COLORS.text, fontSize: 26, fontWeight: '900' },
  priceGroup: { alignItems: 'flex-end' },
  planPrice: { color: COLORS.text, fontSize: 24, fontWeight: '900' },
  planPeriod: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '600' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.12)', marginVertical: 18 },
  planFeatures: { gap: 14, marginBottom: 24 },
  planFeatureRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  planFeatureText: { color: COLORS.text, fontSize: 14, fontWeight: '500' },
  subscribeBtn: { backgroundColor: 'rgba(255,255,255,0.95)', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  subscribeBtnText: { color: '#000', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
});
