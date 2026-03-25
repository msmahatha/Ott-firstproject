import React, { useRef, useState, useCallback, useEffect } from 'react';
import { 
  View, Text, StyleSheet, Pressable, Animated, Dimensions, 
  ActivityIndicator, Alert
} from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import * as ScreenOrientation from 'expo-screen-orientation';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../theme/colors';


const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Mini player dimensions
const MINI_WIDTH = 180;
const MINI_HEIGHT = 100;

interface VideoPlayerProps {
  uri: string;
  posterUri?: string;
  onBack?: () => void;
  isMini?: boolean;
  onToggleMini?: () => void;
  onExpandMini?: () => void;
  onCloseMini?: () => void;
}

function formatTime(millis: number): string {
  const totalSec = Math.floor(millis / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

export default function VideoPlayer({ 
  uri, posterUri, onBack, isMini = false, onToggleMini, onExpandMini, onCloseMini 
}: VideoPlayerProps) {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<AVPlaybackStatus | null>(null);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const controlsTimeout = useRef<NodeJS.Timeout | null>(null);
  const controlsOpacity = useRef(new Animated.Value(1)).current;

  const SPEEDS = [1.0, 1.5, 2.0, 0.5];

  const isPlaying = status?.isLoaded ? status.isPlaying : false;
  const position = status?.isLoaded ? status.positionMillis : 0;
  const duration = status?.isLoaded ? status.durationMillis || 0 : 0;

  // Auto-hide controls after 3s
  const resetControlsTimer = useCallback(() => {
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => {
      if (isPlaying) {
        Animated.timing(controlsOpacity, { toValue: 0, duration: 300, useNativeDriver: true }).start();
        setShowControls(false);
      }
    }, 3000);
  }, [isPlaying, controlsOpacity]);

  useEffect(() => {
    if (showControls && isPlaying) resetControlsTimer();
    return () => { if (controlsTimeout.current) clearTimeout(controlsTimeout.current); };
  }, [showControls, isPlaying, resetControlsTimer]);

  const toggleControls = () => {
    if (showControls) {
      Animated.timing(controlsOpacity, { toValue: 0, duration: 200, useNativeDriver: true }).start();
      setShowControls(false);
    } else {
      setShowControls(true);
      Animated.timing(controlsOpacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      resetControlsTimer();
    }
  };

  const togglePlayPause = async () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      await videoRef.current.pauseAsync();
    } else {
      await videoRef.current.playAsync();
    }
  };

  const seekTo = async (value: number) => {
    if (!videoRef.current || !duration) return;
    await videoRef.current.setPositionAsync(value * duration);
  };

  const skip = async (seconds: number) => {
    if (!videoRef.current) return;
    const newPos = Math.max(0, Math.min(position + seconds * 1000, duration));
    await videoRef.current.setPositionAsync(newPos);
  };

  const toggleFullscreen = async () => {
    if (isFullscreen) {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
      setIsFullscreen(false);
    } else {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      setIsFullscreen(true);
    }
  };

  const onPlaybackStatusUpdate = (s: AVPlaybackStatus) => {
    setStatus(s);
    if (s.isLoaded) {
      setIsBuffering(s.isBuffering);
    }
  };

  const toggleMute = async () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    await videoRef.current.setIsMutedAsync(newMuted);
  };

  const cycleSpeed = async () => {
    if (!videoRef.current) return;
    const currentIdx = SPEEDS.indexOf(playbackSpeed);
    const nextSpeed = SPEEDS[(currentIdx + 1) % SPEEDS.length];
    setPlaybackSpeed(nextSpeed);
    await videoRef.current.setRateAsync(nextSpeed, true);
  };

  const handleSettings = () => {
    Alert.alert('Player Settings', 'Quality: Auto (1080p)\nAudio: English\nSubtitles: Off', [
      { text: 'OK' },
    ]);
  };

  const handleSubtitles = () => {
    Alert.alert('Subtitles', 'Select language:', [
      { text: 'Off' },
      { text: 'English' },
      { text: 'Hindi' },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  // ---- MINI PLAYER MODE ----
  if (isMini) {
    return (
      <View style={styles.miniContainer}>
        <Video
          ref={videoRef}
          source={{ uri }}
          style={styles.miniVideo}
          resizeMode={ResizeMode.COVER}
          shouldPlay
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
        />
        <View style={styles.miniControls}>
          <Pressable onPress={togglePlayPause} style={styles.miniBtn}>
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={18} color="#fff" />
          </Pressable>
          <Pressable onPress={onExpandMini} style={styles.miniBtn}>
            <Ionicons name="expand-outline" size={16} color="#fff" />
          </Pressable>
          <Pressable onPress={onCloseMini} style={styles.miniBtn}>
            <Ionicons name="close" size={16} color="#fff" />
          </Pressable>
        </View>
        <View style={styles.miniProgress}>
          <View style={[styles.miniProgressFill, { width: duration ? `${(position / duration) * 100}%` : '0%' }]} />
        </View>
      </View>
    );
  }

  // ---- FULL PLAYER MODE ----
  const playerHeight = isFullscreen ? SCREEN_HEIGHT : SCREEN_WIDTH * 0.56;

  return (
    <View style={[styles.container, isFullscreen && styles.containerFullscreen, { height: playerHeight }]}>
      <Pressable onPress={toggleControls} style={StyleSheet.absoluteFill}>
        <Video
          ref={videoRef}
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          resizeMode={isFullscreen ? ResizeMode.CONTAIN : ResizeMode.COVER}
          shouldPlay={false}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
          posterSource={posterUri ? { uri: posterUri } : undefined}
          usePoster={!!posterUri}
        />
      </Pressable>

      {isBuffering && (
        <View style={styles.bufferingOverlay}>
          <ActivityIndicator size="large" color={COLORS.accent} />
        </View>
      )}

      {showControls && (
        <Animated.View style={[styles.controlsOverlay, { opacity: controlsOpacity }]} pointerEvents="box-none">
          <LinearGradient colors={['rgba(0,0,0,0.7)', 'transparent']} style={styles.topGradient}>
            <Pressable onPress={onBack} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>

            <View style={styles.topRight}>
              {onToggleMini && (
                <Pressable onPress={onToggleMini} style={styles.topIconBtn}>
                  <MaterialIcons name="picture-in-picture-alt" size={20} color="#fff" />
                </Pressable>
              )}
              <Pressable style={styles.topIconBtn} onPress={handleSettings}>
                <Ionicons name="settings-outline" size={20} color="#fff" />
              </Pressable>
            </View>
          </LinearGradient>

          <View style={styles.centerControls} pointerEvents="box-none">
            <Pressable onPress={() => skip(-10)} style={styles.skipBtn}>
              <Ionicons name="play-back" size={24} color="rgba(255,255,255,0.8)" />
              <Text style={styles.skipText}>10</Text>
            </Pressable>

            <Pressable onPress={togglePlayPause} style={styles.playPauseBtn}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={32} color="#fff" />
            </Pressable>

            <Pressable onPress={() => skip(10)} style={styles.skipBtn}>
              <Ionicons name="play-forward" size={24} color="rgba(255,255,255,0.8)" />
              <Text style={styles.skipText}>10</Text>
            </Pressable>
          </View>

          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.bottomGradient}>
            <View style={styles.seekRow}>
              <Text style={styles.timeText}>{formatTime(position)}</Text>
              <View style={styles.seekBarContainer}>
                <View style={styles.seekBarBg}>
                  <View style={[styles.seekBarFill, { width: duration ? `${(position / duration) * 100}%` : '0%' }]} />
                  <View style={[styles.seekBarThumb, { left: duration ? `${(position / duration) * 100}%` : '0%' }]} />
                </View>
              </View>
              <Text style={styles.timeText}>{formatTime(duration)}</Text>
            </View>

            <View style={styles.bottomControlsRow}>
              <Pressable style={styles.bottomBtn} onPress={toggleMute}>
                <Ionicons name={isMuted ? 'volume-mute-outline' : 'volume-high-outline'} size={20} color="#fff" />
              </Pressable>
              <Pressable style={styles.bottomBtn} onPress={cycleSpeed}>
                <MaterialIcons name="speed" size={20} color="#fff" />
                <Text style={styles.speedLabel}>{playbackSpeed}x</Text>
              </Pressable>
              <Pressable style={styles.bottomBtn} onPress={handleSubtitles}>
                <Ionicons name="text-outline" size={20} color="#fff" />
              </Pressable>
              <Pressable onPress={toggleFullscreen} style={styles.bottomBtn}>
                <Ionicons name={isFullscreen ? 'contract-outline' : 'expand-outline'} size={20} color="#fff" />
              </Pressable>
            </View>
          </LinearGradient>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', backgroundColor: '#000', position: 'relative' },
  containerFullscreen: { width: SCREEN_HEIGHT, height: SCREEN_WIDTH, position: 'absolute', top: 0, left: 0, zIndex: 999 },

  // Controls overlay
  controlsOverlay: { ...StyleSheet.absoluteFillObject, zIndex: 10 },
  topGradient: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, paddingHorizontal: 12, paddingBottom: 30 },
  backBtn: { padding: 10, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 16 },
  topRight: { flexDirection: 'row', gap: 8 },
  topIconBtn: { padding: 8, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 14 },

  centerControls: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 40 },
  skipBtn: { alignItems: 'center', justifyContent: 'center' },
  skipText: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '700', marginTop: -4 },
  playPauseBtn: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(43,143,255,0.35)', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)' },

  bottomGradient: { paddingHorizontal: 16, paddingBottom: 12, paddingTop: 30 },
  seekRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  timeText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '600', minWidth: 35 },
  seekBarContainer: { flex: 1, height: 20, justifyContent: 'center' },
  seekBarBg: { height: 3, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, position: 'relative' },
  seekBarFill: { height: '100%', backgroundColor: COLORS.accent, borderRadius: 2 },
  seekBarThumb: { position: 'absolute', top: -5, width: 13, height: 13, borderRadius: 7, backgroundColor: COLORS.accent, marginLeft: -6, shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.6, shadowRadius: 6 },
  bottomControlsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bottomBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 6 },
  speedLabel: { color: '#fff', fontSize: 12, fontWeight: '700' },

  // Buffering
  bufferingOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', zIndex: 5 },

  // Mini player
  miniContainer: { position: 'absolute', bottom: 100, right: 12, width: MINI_WIDTH, height: MINI_HEIGHT, borderRadius: 12, overflow: 'hidden', backgroundColor: '#000', borderWidth: 1, borderColor: COLORS.glassBorder, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.6, shadowRadius: 12, elevation: 20, zIndex: 999 },
  miniVideo: { width: '100%', height: '100%' },
  miniControls: { position: 'absolute', top: 4, right: 4, flexDirection: 'row', gap: 4 },
  miniBtn: { padding: 6, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 12 },
  miniProgress: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, backgroundColor: 'rgba(255,255,255,0.2)' },
  miniProgressFill: { height: '100%', backgroundColor: COLORS.accent },
});
