// Spotify Clone - Responsive Layout Constants

import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Layout = {
  // Screen Dimensions
  screen: {
    width,
    height,
  },
  
  // Breakpoints for responsive design
  breakpoints: {
    phone: 768,      // < 768px - Mobile phones
    tablet: 1024,    // 768-1024px - Tablets
    desktop: 1200,   // > 1024px - Desktop
    largeDesktop: 1440, // > 1200px - Large screens
  },
  
  // Device type detection
  isPhone: width < 768,
  isTablet: width >= 768 && width < 1024,
  isDesktop: width >= 1024,
  isLargeDesktop: width >= 1440,
  
  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  
  // Border Radius
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
  },
  
  // Typography
  typography: {
    sizes: {
      xs: 10,
      sm: 12,
      md: 14,
      lg: 16,
      xl: 18,
      xxl: 20,
      xxxl: 24,
      display: 32,
      hero: 48,
    },
    weights: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  
  // Component Sizes
  components: {
    // MiniPlayer
    miniPlayer: {
      height: 64,
      artworkSize: 48,
    },
    // Bottom Tab Bar
    tabBar: {
      height: 80,
      iconSize: 24,
    },
    // Album Card
    albumCard: {
      small: 120,
      medium: 160,
      large: 200,
    },
    // Artist Circle
    artistCircle: {
      small: 80,
      medium: 120,
      large: 160,
    },
    // Buttons
    button: {
      height: 48,
      borderRadius: 24,
    },
    // Input
    input: {
      height: 48,
      borderRadius: 8,
    },
  },
  
  // Grid Columns based on device
  gridColumns: {
    phone: 2,
    tablet: 3,
    desktop: 4,
    largeDesktop: 5,
  },
  
  // Animation
  animation: {
    duration: {
      fast: 150,
      normal: 300,
      slow: 500,
    },
    easing: {
      easeIn: 'easeIn',
      easeOut: 'easeOut',
      easeInOut: 'easeInOut',
    },
  },
};

export default Layout;
