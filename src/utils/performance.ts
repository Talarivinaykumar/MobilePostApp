import { Dimensions } from 'react-native';

const { height: screenHeight } = Dimensions.get('window');

// Estimate item height for better FlatList performance
export const ESTIMATED_ITEM_HEIGHT = 150;

// Calculate optimal window size for FlatList
export const getOptimalWindowSize = () => {
  const itemsPerScreen = Math.ceil(screenHeight / ESTIMATED_ITEM_HEIGHT);
  return itemsPerScreen * 2; // 2x screen height
};

// Get initial number of items to render
export const getInitialNumToRender = () => {
  return Math.ceil(screenHeight / ESTIMATED_ITEM_HEIGHT) + 2;
};

// Throttle function for performance optimization
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
}