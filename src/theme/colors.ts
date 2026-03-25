export const COLORS = {
  // Core backgrounds
  background: '#0A0C10',
  surface: '#12151C',
  surfaceElevated: '#1A1E28',
  card: '#161A24',

  // Accent & Brand
  accent: '#2B8FFF',
  accentGlow: 'rgba(43, 143, 255, 0.25)',
  premiumGold: '#F5B841',
  premiumGoldGlow: 'rgba(245, 184, 65, 0.3)',

  // Text
  text: '#FFFFFF',
  textSecondary: '#D1D5E0',
  textMuted: '#6B7394',

  // Overlays & Glass
  glassBg: 'rgba(18, 21, 28, 0.75)',
  glassBorder: 'rgba(255, 255, 255, 0.08)',
  glassHighlight: 'rgba(255, 255, 255, 0.04)',

  // Status
  liveRed: '#FF3B5C',
  success: '#34D399',

  // Gradients (as arrays)
  gradientDark: ['transparent', 'rgba(10, 12, 16, 0.6)', '#0A0C10'] as const,
  gradientAccent: ['#2B8FFF', '#1A5FCC'] as const,
  gradientGold: ['#F5B841', '#D49A2A'] as const,
  gradientPremiumCard: ['#1C2333', '#0F1219'] as const,
};
