# 📋 Knowledge Transfer Document — JioHotstar App

> **Project:** First_app (JioHotstar Clone)  
> **Package ID:** `com.jiohotstar.app`  
> **Tech Stack:** React Native 0.81 · Expo SDK 54 · TypeScript  
> **Last Updated:** March 25, 2026

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & Dependencies](#2-tech-stack--dependencies)
3. [Project Structure](#3-project-structure)
4. [Architecture & Data Flow](#4-architecture--data-flow)
5. [Screens](#5-screens)
6. [Components](#6-components)
7. [State Management](#7-state-management)
8. [Design System](#8-design-system)
9. [Navigation](#9-navigation)
10. [Data Layer](#10-data-layer)
11. [Key Features](#11-key-features)
12. [Build & Run](#12-build--run)
13. [Known Limitations & TODOs](#13-known-limitations--todos)

---

## 1. Project Overview

A premium **OTT streaming app** clone inspired by JioHotstar (Jio + Hotstar). It features a dark-mode-first UI with glassmorphism effects, a video player with PiP (Picture-in-Picture), hero carousels, content categories, watchlist management, and onboarding flow.

### Key Highlights
- 🎬 Full-featured video player with speed control, subtitles, mini-player
- 📱 Onboarding flow with AsyncStorage persistence
- 🎨 Glassmorphism tab bar & header with blur effects
- 💾 All user data persisted via AsyncStorage (watchlist, history, downloads, likes, preferences)
- 📳 Haptic feedback on interactions
- 🔗 Deep linking support (`jiohotstar://` + `https://jiohotstar.com`)

---

## 2. Tech Stack & Dependencies

### Core

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native` | 0.81.5 | Core framework |
| `expo` | ~54.0.33 | Development platform |
| `typescript` | ~5.9.2 | Type safety |
| `react` | 19.1.0 | UI library |

### Navigation

| Package | Purpose |
|---------|---------|
| `@react-navigation/native` | Navigation framework |
| `@react-navigation/bottom-tabs` | Bottom tab navigator |
| `@react-navigation/native-stack` | Stack navigator for screen transitions |

### UI & Media

| Package | Purpose |
|---------|---------|
| `expo-image` | Optimized image loading with caching |
| `expo-av` | Video/audio playback |
| `expo-blur` | BlurView for glassmorphism effects |
| `expo-linear-gradient` | Gradient overlays |
| `expo-haptics` | Haptic feedback |
| `expo-splash-screen` | Splash screen on launch |
| `expo-screen-orientation` | Fullscreen video rotation |
| `@expo/vector-icons` | MaterialCommunityIcons, Ionicons |

### Data & Storage

| Package | Purpose |
|---------|---------|
| `@react-native-async-storage/async-storage` | Persistent local storage |

### Animations

| Package | Purpose |
|---------|---------|
| `react-native-reanimated` | Advanced animations |
| `react-native-gesture-handler` | Gesture handling |

---

## 3. Project Structure

```
First_app/
├── App.tsx                          # Root — navigation setup, onboarding gate
├── app.json                         # Expo config (icons, splash, deep link scheme)
├── eas.json                         # EAS Build profiles (preview APK, production AAB)
├── package.json
├── tsconfig.json
│
├── src/
│   ├── screens/                     # Full-page screens
│   │   ├── HomeScreen.tsx           # Main feed — hero carousel, content rows
│   │   ├── SearchScreen.tsx         # Search functionality
│   │   ├── SportsScreen.tsx         # Sports content
│   │   ├── PremiumScreen.tsx        # Premium subscription plans
│   │   ├── MySpaceScreen.tsx        # User profile & settings
│   │   ├── DetailsScreen.tsx        # Movie/show detail page + video player
│   │   ├── WatchlistScreen.tsx      # User's saved watchlist
│   │   └── OnboardingScreen.tsx     # First-time user onboarding
│   │
│   ├── components/                  # Reusable UI components
│   │   ├── Header.tsx               # Floating glass header with logo, subscribe, cast
│   │   ├── HeroCarousel.tsx         # Auto-scrolling hero banner with actions
│   │   ├── ContentRow.tsx           # Horizontal scrollable content row
│   │   ├── MovieCard.tsx            # Individual movie/show card
│   │   ├── VideoPlayer.tsx          # Full + mini video player with controls
│   │   ├── SkeletonLoader.tsx       # Loading skeleton placeholders
│   │   └── ErrorBoundary.tsx        # React error boundary wrapper
│   │
│   ├── context/
│   │   └── AppContext.tsx           # Global state — watchlist, history, preferences
│   │
│   ├── data/
│   │   └── mockData.ts             # Mock content data (hero, trending, releases)
│   │
│   ├── theme/
│   │   └── colors.ts               # Design tokens — all color constants
│   │
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces (MovieItem, ContentRowData)
│   │
│   └── utils/
│       └── haptics.ts              # Haptic feedback utility wrapper
│
├── android/                         # Native Android project (Gradle, Kotlin)
└── assets/images/                   # App icons, splash screen images
```

---

## 4. Architecture & Data Flow

```mermaid
graph TD
    A["App.tsx<br/>(Root)"] --> B{"Onboarded?"}
    B -- No --> C["OnboardingScreen"]
    B -- Yes --> D["AppProvider<br/>(Context)"]
    D --> E["NavigationContainer"]
    E --> F["Stack Navigator"]
    F --> G["TabGroup<br/>(Bottom Tabs)"]
    F --> H["DetailsScreen"]
    F --> I["WatchlistScreen"]
    G --> G1["HomeScreen"]
    G --> G2["SearchScreen"]
    G --> G3["SportsScreen"]
    G --> G4["PremiumScreen"]
    G --> G5["MySpaceScreen"]

    style A fill:#2B8FFF,color:#fff
    style D fill:#F5B841,color:#000
    style G fill:#12151C,color:#fff
```

### Data Flow Pattern
1. **App.tsx** checks `AsyncStorage` for onboarding status
2. **AppProvider** wraps the entire app, loading persisted state on mount
3. All screens access shared state via `useAppContext()` hook
4. State changes auto-persist to AsyncStorage with 300ms debounce

---

## 5. Screens

### 5.1 HomeScreen
- **File:** `src/screens/HomeScreen.tsx`
- **Features:** Hero carousel, category pills, content rows (trending, releases, popular, continue watching), pull-to-refresh, skeleton loading
- **Data:** Uses `HERO_DATA`, `MOCK_DATA_TRENDING`, `MOCK_DATA_RELEASES`, `MOCK_DATA_POPULAR` from `mockData.ts`

### 5.2 DetailsScreen
- **File:** `src/screens/DetailsScreen.tsx`
- **Features:** Full video player, mini-player on scroll, tabs (Episodes/Trailers/Similar), action buttons (watchlist, share, download, rate), cast & crew info
- **Navigation:** Receives `item` via `route.params`

### 5.3 SearchScreen
- **File:** `src/screens/SearchScreen.tsx`
- **Features:** Search input, category browsing

### 5.4 SportsScreen
- **File:** `src/screens/SportsScreen.tsx`
- **Features:** Sports-specific content layout

### 5.5 PremiumScreen
- **File:** `src/screens/PremiumScreen.tsx`
- **Features:** Subscription plans display

### 5.6 MySpaceScreen
- **File:** `src/screens/MySpaceScreen.tsx`
- **Features:** User profile, settings (dark mode, language, alerts toggles), navigation to watchlist/downloads

### 5.7 WatchlistScreen
- **File:** `src/screens/WatchlistScreen.tsx`
- **Features:** Lists all saved watchlist items

### 5.8 OnboardingScreen
- **File:** `src/screens/OnboardingScreen.tsx`
- **Features:** First-time user welcome flow, persists completion to `@jh_onboarded`

---

## 6. Components

### 6.1 VideoPlayer (`VideoPlayer.tsx`)
The most complex component. Two modes:
- **Full Player:** Poster → play/pause, ±10s skip, seek bar, mute, speed (0.5x/1x/1.5x/2x), subtitles dialog, fullscreen (landscape lock), PiP toggle, settings, buffering indicator
- **Mini Player:** Floating bottom-right overlay with play/pause, expand, close, progress bar

| Prop | Type | Description |
|------|------|-------------|
| `uri` | `string` | Video source URL |
| `posterUri` | `string?` | Poster image before playback |
| `onBack` | `() => void` | Back button handler |
| `isMini` | `boolean` | Render as mini player |
| `onToggleMini` | `() => void` | Switch to mini mode |
| `onExpandMini` | `() => void` | Expand mini → full |
| `onCloseMini` | `() => void` | Close mini player |

### 6.2 HeroCarousel (`HeroCarousel.tsx`)
- Auto-scrolls every 5 seconds
- Shows title, tags, description
- Action buttons: Watch Now, Add to Watchlist, Share
- Pagination dots at bottom

### 6.3 Header (`Header.tsx`)
- Floating glassmorphism header (BlurView on iOS, semi-transparent on Android)
- Background opacity animates with scroll position
- Contains: Logo, Subscribe button, Cast, Notifications (with red dot), Profile avatar

### 6.4 ContentRow (`ContentRow.tsx`)
- Horizontal scrollable list of `MovieCard` items
- Section title above the row

### 6.5 MovieCard (`MovieCard.tsx`)
- Pressable card with image, optional premium badge
- Navigates to `DetailsScreen` on press

### 6.6 SkeletonLoader (`SkeletonLoader.tsx`)
- `SkeletonHero` — placeholder for hero carousel area
- `SkeletonRow` — placeholder for content rows

### 6.7 ErrorBoundary (`ErrorBoundary.tsx`)
- Catches React render errors
- Shows fallback UI instead of crashing

---

## 7. State Management

All global state lives in `AppContext.tsx` using React Context + AsyncStorage.

### Storage Keys

| Key | Type | Description |
|-----|------|-------------|
| `@jh_onboarded` | `string ("true")` | Onboarding completion (in `App.tsx`) |
| `@jh_watchlist` | `MovieItem[]` | Saved watchlist items |
| `@jh_history` | `MovieItem[]` | Watch history (max 20 items) |
| `@jh_downloads` | `MovieItem[]` | Downloaded items |
| `@jh_likes` | `string[]` | Liked item IDs |
| `@jh_language` | `string` | Preferred language |
| `@jh_darkmode` | `string ("true"/"false")` | Dark mode preference |
| `@jh_alerts` | `string ("true"/"false")` | Notifications toggle |

### Context API

```typescript
// Usage in any screen/component:
import { useAppContext } from '../context/AppContext';

const { 
  watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist,
  watchHistory, addToHistory, clearHistory,
  downloads, addToDownloads, removeFromDownloads, isDownloaded,
  likedItems, toggleLike, isLiked,
  activeCategory, setActiveCategory,
  language, setLanguage,
  isDarkMode, toggleDarkMode,
  alertsEnabled, toggleAlerts,
  isReady,                    // false until AsyncStorage hydration completes
} = useAppContext();
```

### Persistence Strategy
- State loads from AsyncStorage on mount (`useEffect` with `Promise.all`)
- Each state slice auto-persists on change via individual `useEffect` hooks
- Watchlist, history, and downloads use **300ms debounce** to avoid excessive writes
- `isReady` flag prevents persistence before hydration completes

---

## 8. Design System

### Color Palette (`src/theme/colors.ts`)

| Token | Hex | Usage |
|-------|-----|-------|
| `background` | `#0A0C10` | App background |
| `surface` | `#12151C` | Cards, surfaces |
| `surfaceElevated` | `#1A1E28` | Elevated elements |
| `accent` | `#2B8FFF` | Primary brand color (blue) |
| `premiumGold` | `#F5B841` | Premium/subscription elements |
| `text` | `#FFFFFF` | Primary text |
| `textSecondary` | `#D1D5E0` | Secondary text |
| `textMuted` | `#6B7394` | Muted text, inactive tabs |
| `liveRed` | `#FF3B5C` | Live indicators, notification dots |
| `success` | `#34D399` | Success states |

### Glassmorphism Values
- `glassBg`: `rgba(18, 21, 28, 0.75)`
- `glassBorder`: `rgba(255, 255, 255, 0.08)`
- `glassHighlight`: `rgba(255, 255, 255, 0.04)`

### Design Patterns
- **Dark mode first** — all backgrounds are near-black
- **Glassmorphism** — header and tab bar use blur + translucent backgrounds
- **Rounded corners** — `borderRadius: 28` for containers, `14-20` for pills/buttons
- **Subtle shadows** — elevated components use black shadow with high opacity

---

## 9. Navigation

### Structure

```
Stack Navigator (headerShown: false)
├── MainTabs (Bottom Tab Navigator)
│   ├── Home       → HomeScreen
│   ├── Search     → SearchScreen
│   ├── Sports     → SportsScreen
│   ├── Premium    → PremiumScreen
│   └── MySpace    → MySpaceScreen
├── Details        → DetailsScreen  (animation: fade_from_bottom)
└── Watchlist      → WatchlistScreen (animation: slide_from_right)
```

### Deep Linking Config

| Route | URL |
|-------|-----|
| Home | `jiohotstar://home` |
| Search | `jiohotstar://search` |
| Sports | `jiohotstar://sports` |
| Premium | `jiohotstar://premium` |
| MySpace | `jiohotstar://profile` |
| Details | `jiohotstar://details/:id` |
| Watchlist | `jiohotstar://watchlist` |

### Tab Bar
- Floating glass tab bar (bottom: 20, width: 88%, borderRadius: 28)
- BlurView on iOS, semi-transparent `rgba(18, 21, 28, 0.95)` on Android
- Haptic feedback on tab press

---

## 10. Data Layer

### Type Definitions (`src/types/index.ts`)

```typescript
interface MovieItem {
  id: string;
  title?: string;
  image: string;        // URL to poster/thumbnail
  isPremium?: boolean;   // Show premium badge
  tags?: string[];       // Genre tags
  description?: string;  // Synopsis
}

interface ContentRowData {
  title: string;         // Section title
  data: MovieItem[];     // Items in the row
}
```

### Mock Data (`src/data/mockData.ts`)

| Export | Count | Usage |
|--------|-------|-------|
| `HERO_DATA` | 3 items | HeroCarousel (Avatar, Interstellar, Dark Knight) |
| `MOCK_DATA_TRENDING` | 6 items | "Trending in India" row |
| `MOCK_DATA_RELEASES` | 5 items | "Latest Releases" row |
| `MOCK_DATA_POPULAR` | 4 items | "Popular Shows" row |
| `CATEGORIES` | 7 items | Category pills (For You, Movies, Sports, TV Shows, etc.) |

All images use **Unsplash** URLs as placeholders.

---

## 11. Key Features

### Video Player
- Full controls: play/pause, seek, skip ±10s, mute, speed cycle, subtitles, settings
- Auto-hide controls after 3 seconds of playback
- Mini PiP mode with progress bar
- Fullscreen with landscape orientation lock

### Onboarding
- Shown once for first-time users
- Completion persisted to AsyncStorage (`@jh_onboarded`)
- Subsequent launches skip directly to main app

### Haptic Feedback
Utility at `src/utils/haptics.ts`:

| Method | Use Case |
|--------|----------|
| `haptics.light()` | Button presses |
| `haptics.medium()` | Important actions (add to watchlist) |
| `haptics.heavy()` | Destructive actions |
| `haptics.selection()` | Tab switching |
| `haptics.success()` | Successful completion |
| `haptics.warning()` | Warning states |
| `haptics.error()` | Error states |

Automatically disabled on web platform.

### Error Handling
- `ErrorBoundary` wraps the entire app
- Prevents white-screen crashes from render errors

---

## 12. Build & Run

### Development

```bash
cd /Users/madhusudanmahatha/First_app

# Install dependencies
npm install

# Start Metro bundler
npx expo start

# Run on Android device/emulator
npx expo run:android

# Run on iOS simulator
npx expo run:ios
```

### Build APK (Cloud via EAS)

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview    # → APK
eas build -p android --profile production  # → AAB for Play Store
```

### Build APK (Local via Gradle)

Requires Android SDK installed. See `APK_BUILD_GUIDE.md` for setup instructions.

```bash
cd android
./gradlew assembleRelease
# Output: android/app/build/outputs/apk/release/app-release.apk
```

### Android Config

| Setting | Value |
|---------|-------|
| Package | `com.jiohotstar.app` |
| Min SDK | 24 (Android 7.0) |
| Target SDK | 36 |
| Compile SDK | 36 |
| Build Tools | 36.0.0 |
| NDK | 27.1.12297006 |
| New Arch | Enabled |
| Edge-to-Edge | Enabled |

---

## 13. Known Limitations & TODOs

| Area | Status | Notes |
|------|--------|-------|
| API Integration | ❌ Not done | Currently using mock data only |
| Real Auth | ❌ Not done | No login/signup flow |
| Search | ⚠️ Partial | UI exists but no search logic |
| Video Seek | ⚠️ Partial | Seek bar shows progress but drag not implemented |
| Push Notifications | ❌ Not done | Alert toggle exists, no real notifications |
| Offline Downloads | ❌ Not done | Download button exists, no real downloads |
| Production Signing | ❌ Not done | Release builds use debug keystore |
| Unit Tests | ❌ Not done | No test files exist |
| CI/CD | ❌ Not done | No automated pipeline |

---

> **GitHub Repository:** https://github.com/msmahatha/Eco-Link.git
