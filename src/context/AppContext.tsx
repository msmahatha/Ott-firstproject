import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MovieItem } from '../types';

const STORAGE_KEYS = {
  WATCHLIST: '@jh_watchlist',
  HISTORY: '@jh_history',
  DOWNLOADS: '@jh_downloads',
  LIKES: '@jh_likes',
  LANGUAGE: '@jh_language',
  DARK_MODE: '@jh_darkmode',
  ALERTS: '@jh_alerts',
};

interface AppState {
  watchlist: MovieItem[];
  addToWatchlist: (item: MovieItem) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
  watchHistory: MovieItem[];
  addToHistory: (item: MovieItem) => void;
  clearHistory: () => void;
  downloads: MovieItem[];
  addToDownloads: (item: MovieItem) => void;
  removeFromDownloads: (id: string) => void;
  isDownloaded: (id: string) => boolean;
  likedItems: string[];
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  alertsEnabled: boolean;
  toggleAlerts: () => void;
  isReady: boolean;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [watchlist, setWatchlist] = useState<MovieItem[]>([]);
  const [watchHistory, setWatchHistory] = useState<MovieItem[]>([]);
  const [downloads, setDownloads] = useState<MovieItem[]>([]);
  const [likedItems, setLikedItems] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState('For You');
  const [language, setLanguage] = useState('English');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [isReady, setIsReady] = useState(false);

  // Load persisted state on mount
  useEffect(() => {
    (async () => {
      try {
        const [wl, hist, dl, likes, lang, dark, alerts] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.WATCHLIST),
          AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
          AsyncStorage.getItem(STORAGE_KEYS.DOWNLOADS),
          AsyncStorage.getItem(STORAGE_KEYS.LIKES),
          AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE),
          AsyncStorage.getItem(STORAGE_KEYS.DARK_MODE),
          AsyncStorage.getItem(STORAGE_KEYS.ALERTS),
        ]);
        if (wl) setWatchlist(JSON.parse(wl));
        if (hist) setWatchHistory(JSON.parse(hist));
        if (dl) setDownloads(JSON.parse(dl));
        if (likes) setLikedItems(JSON.parse(likes));
        if (lang) setLanguage(lang);
        if (dark !== null) setIsDarkMode(dark === 'true');
        if (alerts !== null) setAlertsEnabled(alerts === 'true');
      } catch (e) {
        console.warn('Failed to load persisted state:', e);
      }
      setIsReady(true);
    })();
  }, []);

  // Auto-persist on changes (debounced)
  useEffect(() => {
    if (!isReady) return;
    const timeout = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist)).catch(() => {});
    }, 300);
    return () => clearTimeout(timeout);
  }, [watchlist, isReady]);

  useEffect(() => {
    if (!isReady) return;
    const timeout = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(watchHistory)).catch(() => {});
    }, 300);
    return () => clearTimeout(timeout);
  }, [watchHistory, isReady]);

  useEffect(() => {
    if (!isReady) return;
    const timeout = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEYS.DOWNLOADS, JSON.stringify(downloads)).catch(() => {});
    }, 300);
    return () => clearTimeout(timeout);
  }, [downloads, isReady]);

  useEffect(() => {
    if (!isReady) return;
    AsyncStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(likedItems)).catch(() => {});
  }, [likedItems, isReady]);

  useEffect(() => {
    if (!isReady) return;
    AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language).catch(() => {});
  }, [language, isReady]);

  useEffect(() => {
    if (!isReady) return;
    AsyncStorage.setItem(STORAGE_KEYS.DARK_MODE, String(isDarkMode)).catch(() => {});
  }, [isDarkMode, isReady]);

  useEffect(() => {
    if (!isReady) return;
    AsyncStorage.setItem(STORAGE_KEYS.ALERTS, String(alertsEnabled)).catch(() => {});
  }, [alertsEnabled, isReady]);

  // --- State handlers (unchanged logic) ---
  const addToWatchlist = useCallback((item: MovieItem) => {
    setWatchlist(prev => {
      if (prev.some(i => i.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFromWatchlist = useCallback((id: string) => {
    setWatchlist(prev => prev.filter(i => i.id !== id));
  }, []);

  const isInWatchlist = useCallback((id: string) => {
    return watchlist.some(i => i.id === id);
  }, [watchlist]);

  const addToHistory = useCallback((item: MovieItem) => {
    setWatchHistory(prev => {
      const filtered = prev.filter(i => i.id !== item.id);
      return [item, ...filtered].slice(0, 20);
    });
  }, []);

  const clearHistory = useCallback(() => setWatchHistory([]), []);

  const addToDownloads = useCallback((item: MovieItem) => {
    setDownloads(prev => {
      if (prev.some(i => i.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFromDownloads = useCallback((id: string) => {
    setDownloads(prev => prev.filter(i => i.id !== id));
  }, []);

  const isDownloaded = useCallback((id: string) => {
    return downloads.some(i => i.id === id);
  }, [downloads]);

  const toggleLike = useCallback((id: string) => {
    setLikedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  }, []);

  const isLiked = useCallback((id: string) => likedItems.includes(id), [likedItems]);

  const toggleDarkMode = useCallback(() => setIsDarkMode(prev => !prev), []);
  const toggleAlerts = useCallback(() => setAlertsEnabled(prev => !prev), []);

  return (
    <AppContext.Provider value={{
      watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist,
      watchHistory, addToHistory, clearHistory,
      downloads, addToDownloads, removeFromDownloads, isDownloaded,
      likedItems, toggleLike, isLiked,
      activeCategory, setActiveCategory,
      language, setLanguage,
      isDarkMode, toggleDarkMode,
      alertsEnabled, toggleAlerts,
      isReady,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
