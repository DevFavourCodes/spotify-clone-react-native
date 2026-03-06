// Spotify Clone - Color Constants
// Blue-to-green gradient theme replacing Spotify green

export const Colors = {
  // Primary Gradient Colors
  gradient: {
    start: '#00C6FF',    // Light blue
    middle: '#0072FF',   // Deep blue
    end: '#00D26A',      // Green
  },
  
  // Gradient array for LinearGradient
  primaryGradient: ['#00C6FF', '#0072FF', '#00D26A'],
  blueGradient: ['#00C6FF', '#0072FF'],
  greenGradient: ['#0072FF', '#00D26A'],
  
  // Background Colors (Dark Theme)
  background: {
    primary: '#121212',    // Main background
    secondary: '#181818',  // Card/section background
    tertiary: '#282828',   // Elevated background
    quaternary: '#333333', // Hover states
  },
  
  // Text Colors
  text: {
    primary: '#FFFFFF',    // Main text
    secondary: '#B3B3B3',  // Subtitle/secondary
    tertiary: '#7A7A7A',   // Disabled/muted
  },
  
  // UI Colors
  ui: {
    border: '#282828',
    divider: '#333333',
    overlay: 'rgba(0, 0, 0, 0.7)',
    scrim: 'rgba(0, 0, 0, 0.5)',
  },
  
  // Player Colors
  player: {
    progressBackground: '#4D4D4D',
    progressFill: '#FFFFFF',
    volumeBackground: '#4D4D4D',
  },
  
  // Category Colors (for Browse Categories)
  categories: {
    pop: '#FF6B6B',
    rock: '#4ECDC4',
    hipHop: '#45B7D1',
    electronic: '#96CEB4',
    indie: '#FFEAA7',
    jazz: '#DDA0DD',
    classical: '#98D8C8',
    rnb: '#F7DC6F',
    country: '#BB8FCE',
    latin: '#F8C471',
    metal: '#85929E',
    blues: '#5DADE2',
    folk: '#82E0AA',
    soul: '#EC7063',
    punk: '#A569BD',
    funk: '#F4D03F',
  },
  
  // Status Colors
  status: {
    success: '#00D26A',
    error: '#FF4444',
    warning: '#FFA500',
    info: '#0072FF',
  },
};

export default Colors;
