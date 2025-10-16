import {Dimensions, Platform} from 'react-native';

const {width, height} = Dimensions.get('window');

export const COLORS = {
  // Primary - Black & White
  primary: '#000000',
  secondary: '#18181b',
  success: '#000000',
  warning: '#000000',
  error: '#000000',
  info: '#000000',
  
  // Backgrounds
  background: '#ffffff',
  surface: '#fafafa',
  card: '#ffffff',
  
  // Text
  text: '#09090b',
  textSecondary: '#71717a',
  textLight: '#a1a1aa',
  
  // Borders
  border: '#e4e4e7',
  divider: '#f4f4f5',
  
  // Accents
  accent: '#18181b',
  muted: '#f4f4f5',
  mutedForeground: '#71717a',
  
  // Dark mode (for future use)
  darkBackground: '#09090b',
  darkSurface: '#18181b',
  darkCard: '#27272a',
  darkText: '#fafafa',
  darkTextSecondary: '#a1a1aa',
};

export const SIZES = {
  // Spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Font sizes
  fontXs: 12,
  fontSm: 14,
  fontMd: 16,
  fontLg: 18,
  fontXl: 24,
  fontXxl: 32,
  
  // Border radius
  radiusSm: 4,
  radiusMd: 8,
  radiusLg: 12,
  radiusXl: 16,
  radiusFull: 9999,
  
  // Screen dimensions
  width,
  height,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONTS = {
  regular: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }),
  medium: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }),
  bold: Platform.select({
    ios: 'System',
    android: 'Roboto-Bold',
    default: 'System',
  }),
};

export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
};

export const API_CONFIG = {
  BASE_URL: 'https://api.example.com',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  USER_DATA: '@user_data',
  THEME: '@theme',
  LANGUAGE: '@language',
};

