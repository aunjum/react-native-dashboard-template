import {Dimensions, Platform} from 'react-native';
import {BREAKPOINTS} from '@constants';

/**
 * Check if device is a tablet
 */
export const isTablet = (): boolean => {
  const {width, height} = Dimensions.get('window');
  const aspectRatio = height / width;
  return Math.min(width, height) >= BREAKPOINTS.tablet && aspectRatio < 1.6;
};

/**
 * Check if device is a mobile phone
 */
export const isMobile = (): boolean => {
  return Dimensions.get('window').width < BREAKPOINTS.tablet;
};

/**
 * Check if device is desktop
 */
export const isDesktop = (): boolean => {
  return Dimensions.get('window').width >= BREAKPOINTS.desktop;
};

/**
 * Get responsive size based on screen width
 */
export const getResponsiveSize = (baseSize: number): number => {
  const {width} = Dimensions.get('window');
  
  if (width < BREAKPOINTS.mobile) {
    return baseSize * 0.8;
  } else if (width < BREAKPOINTS.tablet) {
    return baseSize;
  } else if (width < BREAKPOINTS.desktop) {
    return baseSize * 1.2;
  } else {
    return baseSize * 1.4;
  }
};

/**
 * Get number of columns for grid based on screen width
 */
export const getGridColumns = (): number => {
  const {width} = Dimensions.get('window');
  
  if (width < BREAKPOINTS.mobile) {
    return 1;
  } else if (width < BREAKPOINTS.tablet) {
    return 2;
  } else if (width < BREAKPOINTS.desktop) {
    return 3;
  } else {
    return 4;
  }
};

/**
 * Check platform
 */
export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isWindows = Platform.OS === 'windows';
export const isMacOS = Platform.OS === 'macos';

