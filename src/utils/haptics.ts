import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Only trigger haptics on native platforms (not web)
const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

export const haptics = {
  /** Light tap — for button presses, toggles */
  light: () => {
    if (isNative) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },

  /** Medium tap — for important actions like add to watchlist */
  medium: () => {
    if (isNative) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  },

  /** Heavy tap — for destructive actions (delete, remove) */
  heavy: () => {
    if (isNative) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  },

  /** Selection changed — for tab switching, picker changes */
  selection: () => {
    if (isNative) Haptics.selectionAsync();
  },

  /** Success — for successful completion */
  success: () => {
    if (isNative) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },

  /** Warning */
  warning: () => {
    if (isNative) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  },

  /** Error */
  error: () => {
    if (isNative) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  },
};
