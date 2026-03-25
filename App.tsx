import React, { useState, useEffect } from 'react';
import { StyleSheet, StatusBar, View, Platform, ActivityIndicator } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppProvider } from './src/context/AppContext';
import { haptics } from './src/utils/haptics';

import ErrorBoundary from './src/components/ErrorBoundary';

import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import SportsScreen from './src/screens/SportsScreen';
import PremiumScreen from './src/screens/PremiumScreen';
import MySpaceScreen from './src/screens/MySpaceScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import WatchlistScreen from './src/screens/WatchlistScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const COLORS = {
  background: '#0A0C10',
  surface: '#12151C',
  accent: '#2B8FFF',
  text: '#FFFFFF',
  textMuted: '#6B7394',
  premiumGold: '#F5B841',
  glassBorder: 'rgba(255, 255, 255, 0.08)',
};

const CustomTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.background,
    card: COLORS.surface,
    text: COLORS.text,
    border: 'transparent',
    primary: COLORS.accent,
  },
};

function TabBarBackground() {
  return Platform.OS === 'ios' ? (
    <BlurView intensity={80} tint="dark" style={[StyleSheet.absoluteFill, { borderRadius: 28, overflow: 'hidden' }]} />
  ) : (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(18, 21, 28, 0.95)', borderRadius: 28 }]} />
  );
}

function TabGroup() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          alignSelf: 'center',
          width: '88%',
          left: '6%',
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          borderRadius: 28,
          elevation: 20,
          height: 62,
          paddingBottom: 6,
          paddingTop: 6,
          borderWidth: 1,
          borderColor: COLORS.glassBorder,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.6,
          shadowRadius: 20,
          overflow: 'hidden',
        },
        tabBarBackground: () => <TabBarBackground />,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginTop: -2, letterSpacing: 0.2 },
      }}
      screenListeners={{
        tabPress: () => haptics.selection(),
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home', tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home-variant" size={size} color={color} /> }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Search', tabBarIcon: ({ color, size }) => <Ionicons name="search" size={size} color={color} /> }} />
      <Tab.Screen name="Sports" component={SportsScreen} options={{ title: 'Sports', tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="trophy-outline" size={size} color={color} /> }} />
      <Tab.Screen name="Premium" component={PremiumScreen} options={{ title: 'Premium', tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="crown-outline" size={size} color={COLORS.premiumGold} />, tabBarActiveTintColor: COLORS.premiumGold }} />
      <Tab.Screen name="MySpace" component={MySpaceScreen} options={{ title: 'My Space', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" size={size} color={color} /> }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('@jh_onboarded').then((val: string | null) => {
      setIsOnboarded(val === 'true');
    });
  }, []);

  // Show loading while checking onboarding status
  if (isOnboarded === null) {
    return (
      <View style={[styles.safeArea, { justifyContent: 'center', alignItems: 'center' }]}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  // Show onboarding for first-time users
  if (!isOnboarded) {
    return (
      <ErrorBoundary>
        <View style={styles.safeArea}>
          <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
          <OnboardingScreen onComplete={() => setIsOnboarded(true)} />
        </View>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <AppProvider>
        <SafeAreaProvider style={styles.safeArea}>
          <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
          <NavigationContainer 
            theme={CustomTheme}
            linking={{
              prefixes: ['jiohotstar://', 'https://jiohotstar.com'],
              config: {
                screens: {
                  MainTabs: {
                    screens: {
                      Home: 'home',
                      Search: 'search',
                      Sports: 'sports',
                      Premium: 'premium',
                      MySpace: 'profile',
                    },
                  },
                  Details: 'details/:id',
                  Watchlist: 'watchlist',
                },
              },
            }}
          >
            <Stack.Navigator 
              screenOptions={{ 
                headerShown: false,
                animation: 'slide_from_right',
              }}
            >
              <Stack.Screen name="MainTabs" component={TabGroup} />
              <Stack.Screen 
                name="Details" 
                component={DetailsScreen} 
                options={{ animation: 'fade_from_bottom' }}
              />
              <Stack.Screen 
                name="Watchlist" 
                component={WatchlistScreen} 
                options={{ animation: 'slide_from_right' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  }
});
